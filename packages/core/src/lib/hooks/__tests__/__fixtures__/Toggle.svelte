<script lang="ts">
  import Setup from './Setup.svelte'

  interface Props {
    show: boolean
    setup: () => void
  }

  let { show, setup }: Props = $props()
</script>

{#if show}
  <Setup {setup} />
{/if}
