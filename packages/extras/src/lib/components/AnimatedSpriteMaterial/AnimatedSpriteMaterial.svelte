<script lang="ts">
  import { isInstanceOf, T, useParent, useThrelte } from '@threlte/core'
  import {
    DoubleSide,
    MeshBasicMaterial,
    type MeshDepthMaterial,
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
    visible = true,
    ref = $bindable(),

    onload,
    onstart,
    onend,
    onloop,

    ...props
  }: AnimatedSpriteProps = $props()

  const { colorSpace, invalidate } = useThrelte()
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

    if (!current) {
      texture = undefined
      return
    }

    const copy = current.acquireTexture(currentFilter).clone()
    // Matching the output's color space passes the sheet's pixels through unchanged.
    copy.colorSpace = colorSpace.current
    copy.matrixAutoUpdate = false
    copy.needsUpdate = true
    texture = copy

    return () => {
      texture = undefined
      copy.dispose()
      current.releaseTexture(currentFilter)
    }
  })

  // The material stays attached but hidden until there's a frame to draw, so
  // nothing is drawn or casts a shadow in the meantime.
  const shown = $derived(texture !== undefined && sprite.frame >= 0)

  let depthMaterial = $state.raw<MeshDepthMaterial>()

  // WebGL compiles a different shader with and without a map, and doesn't
  // notice the map being added or removed by itself.
  const hasMap = $derived(texture !== undefined)
  $effect(() => {
    void hasMap
    material.needsUpdate = true
    if (depthMaterial) depthMaterial.needsUpdate = true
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

{#if isMesh}
  <T
    is={material}
    bind:ref
    map={texture ?? null}
    toneMapped={false}
    side={DoubleSide}
    shadowSide={DoubleSide}
    {transparent}
    {alphaTest}
    {...props}
    visible={visible && shown}
  />
  <T.MeshDepthMaterial
    bind:ref={depthMaterial}
    attach="customDepthMaterial"
    depthPacking={RGBADepthPacking}
    map={texture ?? null}
    {alphaTest}
  />
{:else}
  <T
    is={material}
    bind:ref
    map={texture ?? null}
    toneMapped={false}
    {transparent}
    {alphaTest}
    {...props}
    visible={visible && shown}
  />
{/if}
