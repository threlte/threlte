<script lang="ts">
  import { onDestroy, onMount } from 'svelte'

  let sim: typeof import('./gamepadSimulator.js').default | undefined

  onMount(async () => {
    sim = (await import('./gamepadSimulator.js')).default

    sim.create()
    sim.connect()
  })

  onDestroy(() => {
    if (!sim) return

    sim.disconnect()
    sim.destroy()
  })
</script>
