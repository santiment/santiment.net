<script lang="ts">
  import { onMount } from 'svelte'

  import { showXmasDialog$ } from './XmasDialog.svelte'
  import { checkXmasPopupHidden } from './storage'

  const showXmasDialog = showXmasDialog$()

  onMount(() => {
    if (checkXmasPopupHidden()) return

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  })

  function onScroll() {
    if (window.scrollY < window.innerHeight) return

    window.removeEventListener('scroll', onScroll)
    showXmasDialog()
  }
</script>
