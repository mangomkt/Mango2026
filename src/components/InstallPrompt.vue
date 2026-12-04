<script setup>
import { ref, onMounted } from 'vue'

const deferred = ref(null)
const show = ref(false)

onMounted(() => {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred.value = e
    if (!localStorage.getItem('mango-install-dismissed')) show.value = true
  })
  window.addEventListener('appinstalled', () => (show.value = false))
})

async function install() {
  if (!deferred.value) return
  deferred.value.prompt()
  await deferred.value.userChoice
  deferred.value = null
  show.value = false
}

function dismiss() {
  show.value = false
  try {
    localStorage.setItem('mango-install-dismissed', '1')
  } catch {}
}
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center gap-4 border-t-4 border-mango-red bg-mango-ink p-4 text-white shadow-xl"
  >
    <img src="/logo.png" alt="" class="h-10 w-10 bg-white p-1" />
    <p class="flex-1 text-sm">Install Mango on your device for quick access.</p>
    <button class="btn btn-primary !px-4 !py-2" @click="install">Install</button>
    <button class="text-sm text-mango-sky" aria-label="Dismiss" @click="dismiss">&times;</button>
  </div>
</template>
