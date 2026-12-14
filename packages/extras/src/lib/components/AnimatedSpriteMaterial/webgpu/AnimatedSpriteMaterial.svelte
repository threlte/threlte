<script lang="ts">
  import { isInstanceOf, T, useParent, useThrelte } from '@threlte/core/webgpu'
  import {
    DoubleSide,
    MeshBasicNodeMaterial,
    SpriteNodeMaterial,
    Texture,
    Vector2,
    Vector4,
    type Material,
    type NodeMaterial
  } from 'three/webgpu'
  import { clamp, materialColor, mix, texture as sample, uniform, uv, vec2, vec4 } from 'three/tsl'
  import type { AnimatedSpriteSheet } from '../AnimatedSpriteSheet.js'
  import type { AnimatedSpriteProps } from '../types.js'
  import { useAnimatedSprite } from '../useAnimatedSprite.svelte.js'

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

  const { renderer, invalidate } = useThrelte()
  const parent = useParent()
  const isMesh = $derived($parent !== undefined && isInstanceOf($parent, 'Mesh'))

  /**
   * The material to draw with. Frames are picked in the shader, which needs a node
   * material: other materials are converted the way the renderer would convert
   * them itself.
   */
  const material = $derived.by((): NodeMaterial => {
    const base: Material =
      typeof is === 'function'
        ? new (is as new () => Material)()
        : (is ?? (isMesh ? new MeshBasicNodeMaterial() : new SpriteNodeMaterial()))

    if ((base as NodeMaterial).isNodeMaterial) return base as NodeMaterial

    // `fromMaterial` is how the renderer converts materials; it's missing from the types.
    const library = renderer.library as unknown as {
      fromMaterial: (material: Material) => NodeMaterial | null
    }
    const converted = library.fromMaterial(base)

    if (!converted) {
      throw new Error(`<AnimatedSpriteMaterial> can't use a ${base.type} on WebGPU.`)
    }

    return converted
  })

  // Each sprite's frame lives in its own uniforms; its texture is shared with every
  // sprite using the same sheet.
  const frameRect = uniform(new Vector4(0, 0, 1, 1))
  const flip = uniform(0)
  const halfTexel = uniform(new Vector2())

  const corner = frameRect.xy
  const size = frameRect.zw
  const local = vec2(mix(uv().x, uv().x.oneMinus(), flip), uv().y)
  // Clamped half a texel inside the frame, so filtering never reaches a neighbor.
  const frameUV = clamp(
    corner.add(local.mul(size)),
    corner.add(halfTexel),
    corner.add(size).sub(halfTexel)
  )
  const placeholder = new Texture()
  const map = sample(placeholder, frameUV)

  // Shadows take their alpha from the color node too, so they keep the sprite's shape.
  const colorNode = vec4(materialColor, 1).mul(map)

  let texture = $state.raw<Texture>()

  const showFrame = (sheet: AnimatedSpriteSheet, frame: number) => {
    const { rects } = sheet
    const i = frame * 4
    frameRect.value.set(rects[i], rects[i + 1], rects[i + 2], rects[i + 3])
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

  // The material stays attached but hidden until there's a frame to draw, so
  // nothing is drawn or casts a shadow in the meantime.
  const shown = $derived(texture !== undefined && sprite.frame >= 0)

  $effect(() => {
    const current = sprite.sheet
    const currentFilter = filter

    if (!current) {
      texture = undefined
      return
    }

    texture = map.value = current.acquireTexture(currentFilter)
    halfTexel.value.set(0.5 / current.width, 0.5 / current.height)
    invalidate()

    return () => {
      texture = undefined
      map.value = placeholder
      current.releaseTexture(currentFilter)
    }
  })

  $effect(() => {
    material.colorNode = colorNode
    material.needsUpdate = true
  })

  $effect(() => {
    flip.value = flipX ? 1 : 0
    invalidate()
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
    bind:ref={() => ref as NodeMaterial | undefined, (value) => (ref = value)}
    map={null}
    toneMapped={false}
    side={DoubleSide}
    shadowSide={DoubleSide}
    {transparent}
    {alphaTest}
    {...props}
    visible={visible && shown}
  />
{:else}
  <T
    is={material}
    bind:ref={() => ref as NodeMaterial | undefined, (value) => (ref = value)}
    map={null}
    toneMapped={false}
    {transparent}
    {alphaTest}
    {...props}
    visible={visible && shown}
  />
{/if}
