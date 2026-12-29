<script lang="ts">
  import { T } from '@threlte/core'
  import { OrbitControls } from '@threlte/extras'
  import SparkRenderer from './Spark/SparkRenderer.svelte'
  import SplatMesh from './Spark/SplatMesh.svelte'
</script>

<SparkRenderer />

<SplatMesh
  url="/splats/palazzo-falson-courtyard.sog"
  quaternion={[1, 0, 0, 0]}
/>

<T.PerspectiveCamera
  makeDefault
  position={[-3.5, 1.8, 3]}
  fov={60}
>
  <OrbitControls
    target={[-3.5, 1.6, 1]}
    maxDistance={2.5}
    maxPolarAngle={1.9}
    enablePan={false}
    autoRotate
    autoRotateSpeed={0.5}
  />
</T.PerspectiveCamera>
