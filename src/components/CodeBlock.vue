<script setup>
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
</script>

<template>
  <div>
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-sm font-medium text-mango-navy">{{ label }}</h2>
      <div class="flex gap-2">
        <button class="btn btn-primary !px-4 !py-1.5" :disabled="!text" @click="copy">
          {{ copied ? 'Copied!' : 'Copy' }}
        </button>
        <button v-if="filename" class="btn btn-ghost !px-4 !py-1.5" :disabled="!text" @click="download">
          Download
        </button>
      </div>
    </div>
    <pre
      class="mt-2 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-mango-sky bg-mango-ink p-5 font-mono text-xs text-mango-sky"
      tabindex="0"
    >{{ text || '…' }}</pre>
  </div>
</template>
