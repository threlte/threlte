<script
  lang="ts"
  module
>
  const loaders: {
    hdr?: HDRCubeTextureLoader
    tex?: CubeTextureLoader
  } = {}
</script>

<script lang="ts">
  import { useCache, useThrelte } from '@threlte/core'
  import { CubeTextureLoader } from 'three'
  import { HDRCubeTextureLoader } from 'three/examples/jsm/loaders/HDRCubeTextureLoader.js'
  import { useSuspense } from '../../../suspense/useSuspense.js'
  import { useEnvironment } from '../utils/useEnvironment.svelte.js'
  import type { CubeEnvironmentProps } from './types.js'

  const ctx = useThrelte()

  let {
    isBackground = false,
    isEnvironment = true,
    scene = ctx.scene,
    texture = $bindable(),
    urls
  }: CubeEnvironmentProps = $props()

  const cache = useCache()
  const suspend = useSuspense()

  useEnvironment(
    () => scene,
    () => texture,
    () => isBackground,
    () => isEnvironment
  )

  const first = $derived(urls?.[0])
  const firstIsHDR = $derived(first?.endsWith('hdr') ?? false)

  const loader = $derived.by(() => {
    if (urls === undefined) return
    if (firstIsHDR) {
      loaders.hdr ??= new HDRCubeTextureLoader()
      return loaders.hdr
    }
    loaders.tex ??= new CubeTextureLoader()
    return loaders.tex
  })

  $effect(() => {
    if (urls === undefined || loader === undefined) {
      return
    }

    const suspendedTexture = suspend(
      cache.remember(() => {
        return loader.loadAsync(urls)
      }, urls)
    )

    let stale = false

    suspendedTexture.then((t) => {
      if (stale) return
      texture = t
    })

    return () => {
      stale = true
      suspendedTexture.then((texture) => {
        texture.dispose()
      })
    }
  })
</script>
