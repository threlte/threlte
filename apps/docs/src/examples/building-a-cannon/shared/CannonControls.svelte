<script lang="ts">
  import { Button, Checkbox, Pane, Slider } from 'svelte-tweakpane-ui'

  // Every step from the firing section on mounts the same panel and the same
  // keyboard shortcuts, so they live here instead of in each App.svelte. The
  // state stays with the scene's owner and is bound in.
  type Props = {
    debug: boolean
    aim: number
    power: number
    onfire: () => void
    onreset: () => void
  }

  let {
    debug = $bindable(),
    aim = $bindable(),
    power = $bindable(),
    onfire,
    onreset
  }: Props = $props()
</script>

<svelte:window
  onkeydown={(e) => {
    // Ignore keys meant for the panel, or space would double-fire a focused button.
    if (e.target instanceof HTMLElement && ['INPUT', 'BUTTON'].includes(e.target.tagName)) return
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      aim = Math.min(85, Math.max(0, aim + (e.key === 'ArrowUp' ? 1 : -1)))
    } else if (e.key === ' ') {
      e.preventDefault()
      onfire()
    }
  }}
/>

<Pane
  position="fixed"
  title="Cannon"
>
  <Checkbox
    bind:value={debug}
    label="Debug"
  />
  <Slider
    bind:value={aim}
    label="Aim"
    min={0}
    max={85}
    step={1}
  />
  <Slider
    bind:value={power}
    label="Power"
    min={0.1}
    max={1}
    step={0.05}
  />
  <Button
    title="Fire"
    on:click={onfire}
  />
  <Button
    title="Reset"
    on:click={onreset}
  />
</Pane>
