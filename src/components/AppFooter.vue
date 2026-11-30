<template>
  <footer class="bg-mango-navy text-mango-sky">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 md:flex-row md:items-center">
      <div class="flex items-center gap-3">
        <img src="/logo.png" alt="" class="h-8 w-8" />
        <span class="font-display text-lg text-white">Mango Marketing</span>
      </div>
      <p class="text-sm">&copy; {{ new Date().getFullYear() }} Mango Marketing. All rights reserved.</p>
    </div>
  </footer>
</template>
