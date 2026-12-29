<script lang="ts">
  import { Canvas } from '@threlte/core/webgpu'
  import { NoToneMapping } from 'three/webgpu'
  import Scene from './Scene.svelte'
</script>

<div>
  <!-- WebGPU tone maps the whole frame, so it's turned off to keep the pixel art's colors. -->
  <Canvas toneMapping={NoToneMapping}>
    <Scene />
  </Canvas>
</div>

<style>
  div {
    background-color: black;
    height: 100%;
  }
</style>
