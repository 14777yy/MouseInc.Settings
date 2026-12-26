import { defineComponent } from 'vue'
import type { MenuItem } from '@/types'
// import CommonIcon from '_c/common-icon'
import { showTitle } from '@/libs/util'
export default defineComponent({
  components: {
    // CommonIcon
  },
  methods: {
    showTitle (item: MenuItem) {
      return showTitle(item, { $t: this.$t })
    },
    showChildren (item: MenuItem) {
      return item.children && (item.children.length > 1 || (item.meta && item.meta.showAlways))
    },
    getNameOrHref (item: MenuItem, children0?: boolean) {
      return item.href ? `isTurnByHref_${item.href}` : (children0 ? item.children?.[0]?.name : item.name)
    }
  }
})
