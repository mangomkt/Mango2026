<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import InstallPrompt from './components/InstallPrompt.vue'
import PageCurtain from './components/PageCurtain.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="skip-link">Skip to content</a>
    <AppHeader />
    <main id="main" class="flex-1">
      <RouterView />
    </main>
    <AppFooter />
    <InstallPrompt />
    <PageCurtain />
  </div>
</template>
