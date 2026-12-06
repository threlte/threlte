<script lang="ts">
  import { useThrelte } from '@threlte/core'

  // <World> creates its simulation and synchronization stages once per
  // scheduler and keeps them after it unmounts. A new <World> would reuse the
  // old stages, including their leftover fixed-step time. Dropping them here
  // gives every run a fresh physics world, while the canvas (and its WebGL
  // renderer) stays alive.
  const { scheduler } = useThrelte()

  for (const stage of scheduler.stages) {
    const name = typeof stage.key === 'symbol' ? stage.key.description : undefined
    if (name === 'simulation' || name === 'synchronization') {
      scheduler.removeStage(stage.key)
    }
  }
</script>
