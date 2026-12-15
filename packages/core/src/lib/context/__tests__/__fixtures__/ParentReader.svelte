<script lang="ts">
  import type { Object3D } from 'three'
  import { useParent } from '../../fragments/parent.js'
  import { useParentObject3D } from '../../fragments/parentObject3D.js'

  interface Props {
    name: string
    onread: (name: string, parent: unknown, parentObject3D: Object3D) => void
  }

  let { name, onread }: Props = $props()

  const parent = useParent()
  const parentObject3D = useParentObject3D()

  $effect(() => {
    onread(name, parent.current, parentObject3D.current)
  })
</script>
