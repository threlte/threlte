<script lang="ts">
  import { Canvas } from '@threlte/core'
  import { World } from '@threlte/rapier'
  import CannonControls from '../shared/CannonControls.svelte'
  import Scene from './Scene.svelte'

  let debug = $state(false)
  let aim = $state(18)
  let power = $state(1)

  // Bumping fireSignal fires the cannon, resetKey rebuilds the whole scene.
  let fireSignal = $state(0)
  let resetKey = $state(0)
</script>

<CannonControls
  bind:debug
  bind:aim
  bind:power
  onfire={() => (fireSignal += 1)}
  onreset={() => {
    fireSignal = 0
    resetKey += 1
  }}
/>

<div>
  <Canvas>
    <World>
      {#key resetKey}
        <Scene
          {debug}
          {aim}
          {power}
          {fireSignal}
        />
      {/key}
    </World>
  </Canvas>
</div>

<style>
  div {
    height: 100%;
  }
</style>
