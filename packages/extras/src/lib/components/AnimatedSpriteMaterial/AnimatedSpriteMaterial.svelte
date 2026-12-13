<script lang="ts">
  import { isInstanceOf, T, useParent, useThrelte } from '@threlte/core'
  import {
    DoubleSide,
    MeshBasicMaterial,
    RGBADepthPacking,
    SpriteMaterial,
    type Texture
  } from 'three'
  import type { AnimatedSpriteSheet } from './AnimatedSpriteSheet.js'
  import type { AnimatedSpriteProps } from './types.js'
  import { useAnimatedSprite } from './useAnimatedSprite.svelte.js'

  let {
    sheet,
    textureUrl,
    dataUrl = '',
    animation = '',
    loop = true,
    autoplay = true,
    fps = 10,
    filter = 'nearest',
    alphaTest = 0.1,
    delay = 0,
    transparent = true,
    flipX = false,
    startFrame = 0,
    endFrame = undefined,
    rows = 1,
    columns = undefined,
    totalFrames = 0,
    is,
    ref = $bindable(),

    onload,
    onstart,
    onend,
    onloop,

    ...props
  }: AnimatedSpriteProps = $props()

  const { invalidate } = useThrelte()
  const parent = useParent()
  const isMesh = $derived($parent !== undefined && isInstanceOf($parent, 'Mesh'))
  const material = $derived(is ?? (isMesh ? new MeshBasicMaterial() : new SpriteMaterial()))

  /**
   * This sprite's own copy of the sheet's texture: WebGL materials pick the frame
   * through the texture's UV transform. Copies share the image on the GPU.
   */
  let texture = $state.raw<Texture>()

  const showFrame = (sheet: AnimatedSpriteSheet, frame: number) => {
    if (!texture) return

    const { rects } = sheet
    const i = frame * 4
    const width = rects[i + 2]

    // uv * size + corner; mirrored by starting from the right edge with a negative width.
    texture.matrix.setUvTransform(
      flipX ? rects[i] + width : rects[i],
      rects[i + 1],
      flipX ? -width : width,
      rects[i + 3],
      0,
      0,
      0
    )
  }

  const sprite = useAnimatedSprite(
    {
      get sheet() {
        return sheet
      },
      get source() {
        return textureUrl ? { textureUrl, dataUrl, rows, columns, totalFrames } : undefined
      },
      get animation() {
        return animation
      },
      get startFrame() {
        return startFrame
      },
      get endFrame() {
        return endFrame
      },
      get autoplay() {
        return autoplay
      },
      get loop() {
        return loop
      },
      get fps() {
        return fps
      },
      get delay() {
        return delay
      },
      get onload() {
        return onload
      },
      get onstart() {
        return onstart
      },
      get onend() {
        return onend
      },
      get onloop() {
        return onloop
      }
    },
    showFrame
  )

  $effect(() => {
    const current = sprite.sheet
    const currentFilter = filter

    if (!current) return

    const copy = current.acquireTexture(currentFilter).clone()
    copy.matrixAutoUpdate = false
    copy.needsUpdate = true
    texture = copy

    return () => {
      copy.dispose()
      current.releaseTexture(currentFilter)
    }
  })

  // Redraws when the texture or `flipX` changes; frame changes draw themselves.
  $effect(() => {
    if (texture && sprite.sheet && sprite.frame >= 0) {
      showFrame(sprite.sheet, sprite.frame)
      invalidate()
    }
  })

  /**
   * Plays the animation.
   */
  export const play = sprite.play

  /**
   * Pauses the animation.
   */
  export const pause = sprite.pause
</script>

{#if texture && isMesh}
  <T
    is={material}
    bind:ref
    map={texture}
    toneMapped={false}
    side={DoubleSide}
    shadowSide={DoubleSide}
    {transparent}
    {alphaTest}
    {...props}
  />
  <T.MeshDepthMaterial
    attach="customDepthMaterial"
    depthPacking={RGBADepthPacking}
    map={texture}
    {alphaTest}
  />
{:else if texture}
  <T
    is={material}
    bind:ref
    map={texture}
    toneMapped={false}
    {transparent}
    {alphaTest}
    {...props}
  />
{/if}
