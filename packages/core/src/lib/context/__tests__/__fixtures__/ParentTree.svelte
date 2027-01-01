<script lang="ts">
  import type { Material, Object3D } from 'three'
  import { T } from '../../../components/T/T.js'
  import ParentReader from './ParentReader.svelte'

  interface Props {
    object: Object3D
    material: Material
    looseMaterial: Material
    onread: (name: string, parent: unknown, parentObject3D: Object3D) => void
  }

  let { object, material, looseMaterial, onread }: Props = $props()
</script>

<ParentReader
  name="root"
  {onread}
/>

<T is={object}>
  <ParentReader
    name="object"
    {onread}
  />

  <T
    is={material}
    attach={false}
  >
    <ParentReader
      name="material"
      {onread}
    />
  </T>
</T>

<T
  is={looseMaterial}
  attach={false}
>
  <ParentReader
    name="loose-material"
    {onread}
  />
</T>
