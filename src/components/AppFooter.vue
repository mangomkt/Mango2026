<template>
  <div>
    <div class="scallop" style="--scallop-color: #2c5071" aria-hidden="true" />
    <footer class="on-dark bg-mango-navy text-mango-sky">
      <div class="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between">
        <div class="flex items-center gap-3">
          <img src="/logo.png" alt="" class="h-10 w-10" />
          <span class="font-display text-2xl text-white">Mango Marketing</span>
        </div>
        <nav class="flex gap-6 text-sm font-medium" aria-label="Footer">
          <RouterLink to="/services" class="transition hover:text-mango-yellow">Services</RouterLink>
          <RouterLink to="/tools" class="transition hover:text-mango-yellow">Free tools</RouterLink>
          <RouterLink to="/contact" class="transition hover:text-mango-yellow">Contact</RouterLink>
        </nav>
        <p class="text-sm">&copy; {{ new Date().getFullYear() }} Mango Marketing</p>
      </div>
    </footer>
  </div>
</template>
