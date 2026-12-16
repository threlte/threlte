<script lang="ts">
  import { useThrelte } from '@threlte/core/webgpu'
  import { useGltf, useTexture } from '@threlte/extras/webgpu'
  import { SheetObject } from '@threlte/theatre'
  import type { Mesh } from 'three/webgpu'
  import { EquirectangularReflectionMapping, SRGBColorSpace } from 'three/webgpu'
  import Scene from './Scene.svelte'
  import ScrollSheet from './ScrollSheet.svelte'
  import { cubeGeometry } from './state'

  type CubeGltf = {
    nodes: {
      Cube: Mesh
    }
    materials: {}
  }

  const { scene } = useThrelte()
  const cube = useGltf<CubeGltf>('/cube.glb')
  const env = useTexture('/oil-on-water.png', {
    transform(texture) {
      texture.mapping = EquirectangularReflectionMapping
      texture.colorSpace = SRGBColorSpace
    }
  })

  cube.then((gltf) => {
    cubeGeometry.set(gltf.nodes.Cube.geometry)
  })
  env.then((texture) => {
    scene.environment = texture
    scene.environmentIntensity = 10
  })
</script>

<ScrollSheet
  name="Environment"
  startAtScrollPosition={0}
  endAtScrollPosition={5}
  useSpring
>
  <SheetObject
    key="Settings"
    props={{
      rotation: {
        x: 0,
        y: 0,
        z: 0
      }
    }}
    onchange={(values) => {
      scene.environmentRotation.x = values.rotation.x
      scene.environmentRotation.y = values.rotation.y
      scene.environmentRotation.z = values.rotation.z
    }}
  />
</ScrollSheet>

{#if $cubeGeometry && $env}
  <Scene />
{/if}
