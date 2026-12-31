<script lang="ts">
  import { Canvas, T, useStage, useTask, useThrelte } from '@threlte/core/webgpu'
  import { NeutralToneMapping, WebGPURenderer } from 'three/webgpu'
  import Gizmo from '../../webgpu/Gizmo.svelte'
  import OrbitControls from '../../../controls/OrbitControls/OrbitControls.svelte'

  type Props = {
    gizmo: boolean
    forceWebGL: boolean
    alpha: boolean
    onframe: (renderer: WebGPURenderer) => void
    onready: (advance: () => void) => void
  }

  let { gizmo, forceWebGL, alpha, onframe, onready }: Props = $props()
</script>

{#snippet probe()}
  {@const { renderer, renderStage, advance } = useThrelte()}
  {@const stage = useStage(Symbol('gizmo-test-probe'), { after: renderStage })}
  {useTask(() => onframe(renderer), { stage, autoInvalidate: false })}
  {onready(advance)}
{/snippet}

<div style="width: 300px; height: 200px;">
  <Canvas
    toneMapping={NeutralToneMapping}
    createRenderer={(canvas) => new WebGPURenderer({ canvas, antialias: true, alpha, forceWebGL })}
    renderMode="manual"
    dpr={1}
  >
    <T.PerspectiveCamera
      makeDefault
      position={[3, 3, 3]}
      oncreate={(ref) => ref.lookAt(0, 0, 0)}
    >
      <OrbitControls>
        {#if gizmo}
          <Gizmo />
        {/if}
      </OrbitControls>
    </T.PerspectiveCamera>

    <T.Mesh scale={4}>
      <T.BoxGeometry />
      <T.MeshBasicMaterial color="#ff8040" />
    </T.Mesh>

    {@render probe()}
  </Canvas>
</div>
