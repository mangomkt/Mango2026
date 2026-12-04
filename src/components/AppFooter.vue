<template>
  <footer class="on-dark border-t border-white/10 bg-mango-ink text-mango-sky">
    <div class="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
      <div class="flex items-center gap-3">
        <img src="/logo.png" alt="" class="h-10 w-10" />
        <span class="font-display text-xl text-white">Mango Marketing</span>
      </div>
      <nav class="flex gap-6 text-sm font-medium" aria-label="Footer">
        <RouterLink to="/services" class="transition hover:text-mango-yellow">Services</RouterLink>
        <RouterLink to="/tools" class="transition hover:text-mango-yellow">Free tools</RouterLink>
        <RouterLink to="/contact" class="transition hover:text-mango-yellow">Contact</RouterLink>
      </nav>
      <p class="text-sm">&copy; {{ new Date().getFullYear() }} Mango Marketing</p>
    </div>
  </footer>
</template>
