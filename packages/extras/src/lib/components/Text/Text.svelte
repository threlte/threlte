<script lang="ts">
  import { observe, T, useThrelte } from '@threlte/core'
  import { tick } from 'svelte'
  import { preloadFont, Text as TroikaText } from 'troika-three-text'
  import { useSuspense } from '../../suspense/useSuspense.js'
  import type { TextProps } from './types.js'

  let {
    font = null,
    characters = null,
    sdfGlyphSize = null,
    ref = $bindable(),
    onsync,
    children,
    ...props
  }: TextProps = $props()

  const text = new TroikaText()

  const { invalidate } = useThrelte()

  const onUpdate = async () => {
    await tick()
    text.sync(() => {
      invalidate()
      onsync?.()
    })
  }

  const propsToListenTo = [
    'text',
    'anchorX',
    'anchorY',
    'curveRadius',
    'direction',
    'fontSize',
    'letterSpacing',
    'lineHeight',
    'maxWidth',
    'overflowWrap',
    'textAlign',
    'textIndent',
    'whiteSpace',
    'material',
    'color',
    'depthOffset',
    'clipRect',
    'glyphGeometryDetail',
    'outlineWidth',
    'outlineColor',
    'outlineOpacity',
    'outlineBlur',
    'outlineOffsetX',
    'outlineOffsetY',
    'strokeWidth',
    'strokeColor',
    'strokeOpacity',
    'fillOpacity',
    'colorRanges'
  ]

  observe(
    // `font`, `characters` and `sdfGlyphSize` are destructured above, so they are not in `props`.
    () => [font, characters, sdfGlyphSize, ...propsToListenTo.map((key) => props[key])],
    () => {
      onUpdate()
    }
  )

  const suspend = useSuspense()

  $effect(() => {
    suspend(new Promise((res) => preloadFont({ font, characters, sdfGlyphSize }, res)))
  })
</script>

<T
  is={text}
  bind:ref
  {...props}
  {font}
  {characters}
  {sdfGlyphSize}
>
  {@render children?.({ ref: text })}
</T>
