<script lang="ts">
  import { T } from '@threlte/core'
  import type { Mesh } from 'three'
  import type { TransformControls as ThreeTransformControls } from 'three/examples/jsm/controls/TransformControls.js'
  import TransformControls from '../../TransformControls.svelte'

  let { onrefs }: { onrefs: (mesh?: Mesh, controls?: ThreeTransformControls) => void } = $props()

  let mesh = $state<Mesh>()
  let controls = $state<ThreeTransformControls>()

  $effect(() => onrefs(mesh, controls))
</script>

<T.Mesh bind:ref={mesh} />

<TransformControls
  object={mesh}
  bind:controls
/>
