<script lang="ts">
  import { SplatMesh } from '@sparkjsdev/spark'
  import { T, useThrelte, type Props } from '@threlte/core'

  let { url, ...rest }: Props<SplatMesh> & { url: string } = $props()

  const { invalidate } = useThrelte()

  const splat = $derived(new SplatMesh({ url, onLoad: invalidate }))
</script>

<T
  is={splat}
  {...rest}
/>
