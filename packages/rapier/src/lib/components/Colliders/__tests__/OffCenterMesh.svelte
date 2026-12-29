<script lang="ts">
  import type { Collider } from '@dimforge/rapier3d-compat'
  import { T } from '@threlte/core'
  import { BoxGeometry } from 'three'
  import World from '../../World/World.svelte'
  import AutoColliders from '../AutoColliders/AutoColliders.svelte'
  import type { AutoCollidersProps } from '../AutoColliders/types.js'

  let {
    shape,
    oncreate
  }: {
    shape: AutoCollidersProps<never>['shape']
    oncreate: (colliders: Collider[]) => void
  } = $props()

  // a unit box whose origin sits at its bottom face, like most character models
  const geometry = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
</script>

<World gravity={[0, 0, 0]}>
  <AutoColliders
    {shape}
    {oncreate}
  >
    <T.Mesh
      {geometry}
      scale={4}
      rotation.z={Math.PI / 2}
    />
  </AutoColliders>
</World>
