import { defineComponent, type PropType } from 'vue'
import type { MenuItem } from '@/types'
export default defineComponent({
  props: {
    parentItem: {
      type: Object as PropType<MenuItem>,
      default: () => ({ name: '' })
    },
    theme: String,
    iconSize: Number
  },
  computed: {
    parentName () {
      return this.parentItem.name
    },
    children () {
      return this.parentItem.children
    },
    textColor () {
      return this.theme === 'dark' ? '#fff' : '#495060'
    }
  }
})
