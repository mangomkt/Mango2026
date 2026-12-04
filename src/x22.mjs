
import { ref, computed } from 'vue'
import { tools, toolCategories } from '../data/tools'
import PageHeader from '../components/PageHeader.vue'

const q = ref('')

const grouped = computed(() => {
  const term = q.value.trim().toLowerCase()
  return toolCategories
    .map((c) => ({
      ...c,
      items: tools.filter(
        (t) => t.category === c.key && (!term || (t.title + ' ' + t.text).toLowerCase().includes(term))
      )
    }))
    .filter((c) => c.items.length)
})
