
import { services } from '../data/site'
import { tools, featuredTools } from '../data/tools'
import SiteCheck from '../components/SiteCheck.vue'
import { useEnter, reducedMotion } from '../utils/motion'

const ready = useEnter()
const accents = ['border-mango-red', 'border-mango-yellow', 'border-mango-navy', 'border-mango-sky']

// Soft spotlight in the hero that follows the pointer
function glow(e) {
  if (reducedMotion()) return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
  e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
}
