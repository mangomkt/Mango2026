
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
