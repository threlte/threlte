<script lang="ts">
  import { T } from '@threlte/core/webgpu'
  import {
    AnimatedSpriteMaterial,
    Grid,
    OrbitControls,
    useAnimatedSpriteSheet
  } from '@threlte/extras/webgpu'
  import { Color } from 'three/webgpu'

  // Both punks share one texture and one copy of the frame data.
  const punk = useAnimatedSpriteSheet({
    textureUrl: '/textures/sprites/punk.png',
    dataUrl: '/textures/sprites/punk.json'
  })
  let visible = $state(true)
  setTimeout(() => (visible = false), 4000)
</script>

<T.OrthographicCamera
  makeDefault
  near={-100}
  far={100}
  zoom={150}
  position={[5, 1.5, 3]}
  oncreate={(ref) => ref.lookAt(0, 0, 0)}
>
  <OrbitControls
    enableDamping
    enablePan={false}
    enableZoom={false}
    maxPolarAngle={Math.PI / 2.5}
    minPolarAngle={Math.PI / 6}
  />
</T.OrthographicCamera>

<T
  is={new Color('#8fb8de')}
  attach="background"
/>

<Grid
  position.y={0.001}
  type="polar"
  fadeDistance={10}
  infiniteGrid
/>

<T.Mesh
  position.y={1}
  position.x={-2}
  castShadow
  receiveShadow
>
  <T.MeshStandardMaterial color="white" />
  <T.SphereGeometry />
</T.Mesh>

<T.Mesh
  receiveShadow
  rotation.x={-Math.PI / 2}
>
  <T.PlaneGeometry args={[1000, 1000]} />
  <T.MeshStandardMaterial />
</T.Mesh>

{#each [-0.6, 0.6] as z, index (z)}
  <T.Mesh
    position.y={0.5}
    position.z={z}
    rotation.y={Math.PI / 2}
    castShadow
    receiveShadow
  >
    <AnimatedSpriteMaterial
      sheet={visible ? punk.current : undefined}
      animation="Idle_Left"
      flipX={index === 1}
    />
    <T.PlaneGeometry />
  </T.Mesh>
{/each}
