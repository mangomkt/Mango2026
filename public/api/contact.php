<?php
declare(strict_types=1);

/**
 * Contact form endpoint: validates the submission and emails it through Mailjet.
 * Credentials live in config.php (written by the deploy workflow from GitHub secrets).
 * Never put keys in this file or in the front-end code.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $body): never
{
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean(string $s, int $max): string
{
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    return mb_substr(trim($s), 0, $max);
}

function clientIp(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    // Behind a proxy (Cloudways' Nginx/Varnish) the real visitor is in X-Forwarded-For
    $isPrivate = filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) === false;
    if ($isPrivate && !empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $first = trim(explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'])[0]);
        if (filter_var($first, FILTER_VALIDATE_IP)) {
            return $first;
        }
    }
    return $ip;
}

/** Counts hits in the last hour for a key. Returns true if the limit is already reached. */
function rateLimited(string $key, int $limit): bool
{
    $file = sys_get_temp_dir() . '/mango_rl_' . sha1($key) . '.json';
    $fh = @fopen($file, 'c+');
    if (!$fh) {
        return false; // can't track: fail open rather than block real visitors
    }
    flock($fh, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($fh), true);
    $now = time();
    $hits = array_values(array_filter(is_array($hits) ? $hits : [], fn ($t) => is_int($t) && $t > $now - 3600));
    $limited = count($hits) >= $limit;
    if (!$limited) {
        $hits[] = $now;
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($hits));
    }
    flock($fh, LOCK_UN);
    fclose($fh);
    return $limited;
}

// ---- Request checks -------------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Use POST.']);
}

// Only accept submissions from this site's own pages
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = (string) parse_url($origin, PHP_URL_HOST);
    $host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
    if ($originHost === '' || strcasecmp($originHost, (string) $host) !== 0) {
        respond(403, ['ok' => false, 'error' => 'Not allowed.']);
    }
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw === false ? '' : $raw, true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Something was wrong with that request. Please try again.']);
}

// Spam traps: a hidden field real people never fill in, and a minimum time on the page.
// Bots get a fake "success" so they don't learn what failed.
if (!empty($data['website']) || (int) ($data['elapsed'] ?? 0) < 2500) {
    respond(200, ['ok' => true]);
}

// ---- Validation -----------------------------------------------------------

$services = [
    'websites' => 'Websites',
    'seo' => 'SEO Optimization',
    'ada' => 'ADA Compliance',
    'email' => 'Email Marketing',
];

$name = clean((string) ($data['name'] ?? ''), 100);
$email = clean((string) ($data['email'] ?? ''), 254);
$message = clean((string) ($data['message'] ?? ''), 5000);
$serviceKey = (string) ($data['service'] ?? '');
$service = $services[$serviceKey] ?? 'Not sure yet';

if ($name === '') {
    respond(400, ['ok' => false, 'error' => 'Please enter your name.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['ok' => false, 'error' => 'Please enter a valid email address.']);
}
if (mb_strlen($message) < 5) {
    respond(400, ['ok' => false, 'error' => 'Please tell us a little about your project.']);
}

// ---- Rate limits ----------------------------------------------------------

if (rateLimited('ip:' . clientIp(), 5) || rateLimited('all', 60)) {
    respond(429, ['ok' => false, 'error' => 'Too many messages in a short time. Please try again in an hour.']);
}

// ---- Config ---------------------------------------------------------------

$configFile = __DIR__ . '/config.php';
$config = is_file($configFile) ? require $configFile : [];
foreach (['api_key', 'api_secret', 'mail_to', 'mail_from'] as $k) {
    if (empty($config[$k])) {
        error_log("contact.php: missing config value '$k' (see README, Contact form)");
        respond(500, ['ok' => false, 'error' => 'The contact form is not set up yet. Please email us directly.']);
    }
}

// ---- Send through Mailjet -------------------------------------------------

$subject = clean('New website enquiry from ' . $name, 150);
$text = "Name: $name\nEmail: $email\nInterested in: $service\n\n$message\n";
$esc = fn (string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$html = '<p><strong>Name:</strong> ' . $esc($name) . '<br>'
    . '<strong>Email:</strong> ' . $esc($email) . '<br>'
    . '<strong>Interested in:</strong> ' . $esc($service) . '</p>'
    . '<p>' . nl2br($esc($message)) . '</p>';

$recipients = array_map(
    fn (string $e): array => ['Email' => trim($e)],
    array_filter(explode(',', (string) $config['mail_to']), fn ($e) => trim($e) !== '')
);

$payload = ['Messages' => [[
    'From' => ['Email' => $config['mail_from'], 'Name' => 'Mango Marketing website'],
    'To' => array_values($recipients),
    'ReplyTo' => ['Email' => $email, 'Name' => $name],
    'Subject' => $subject,
    'TextPart' => $text,
    'HTMLPart' => $html,
]]];

$ch = curl_init($config['api_url'] ?? 'https://api.mailjet.com/v3.1/send');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_USERPWD => $config['api_key'] . ':' . $config['api_secret'],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_TIMEOUT => 15,
]);
$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
$curlError = curl_error($ch);
curl_close($ch);

$result = is_string($response) ? json_decode($response, true) : null;
$sent = $status === 200 && ($result['Messages'][0]['Status'] ?? '') === 'success';

if (!$sent) {
    // Details go to the server error log, never to the visitor
    error_log('contact.php: Mailjet failed. HTTP ' . $status . ' ' . $curlError . ' ' . substr((string) $response, 0, 500));
    respond(502, ['ok' => false, 'error' => 'We could not send your message right now. Please try again, or email us directly.']);
}

respond(200, ['ok' => true]);
