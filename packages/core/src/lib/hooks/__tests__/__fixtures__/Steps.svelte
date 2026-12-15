<script lang="ts">
  import { untrack } from 'svelte'
  import Setup from './Setup.svelte'

  interface Props {
    setup: () => void
    steps: (() => void)[]
    step: number
  }

  const props: Props = $props()

  untrack(() => props.setup())
</script>

{#each props.steps.slice(0, props.step) as step}
  <Setup setup={step} />
{/each}
