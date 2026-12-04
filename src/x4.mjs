
import { ref } from 'vue'

const props = defineProps({
  text: { type: String, default: '' },
  label: { type: String, default: 'Output' },
  filename: { type: String, default: '' },
  mime: { type: String, default: 'text/plain' }
})

const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.text)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    /* clipboard unavailable: user can select the text manually */
  }
}

function download() {
  const href = URL.createObjectURL(new Blob([props.text], { type: props.mime }))
  const a = document.createElement('a')
  a.href = href
  a.download = props.filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}
