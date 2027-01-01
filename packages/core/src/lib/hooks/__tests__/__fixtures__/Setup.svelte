<script lang="ts">
  import { untrack } from 'svelte'

  interface Props {
    setup: () => void
  }

  const props: Props = $props()

  untrack(() => props.setup())
</script>
