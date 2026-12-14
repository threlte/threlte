import { useCache, useLoader } from '@threlte/core'
import { FileLoader, TextureLoader, type Texture } from 'three'
import { useSuspense } from '../../suspense/useSuspense.js'
import {
  AnimatedSpriteSheet,
  gridSpriteSheetData,
  parseSpriteSheetData
} from './AnimatedSpriteSheet.js'
import type { AnimatedSpriteSheetSource, SpriteJsonData } from './types.js'

/**
 * Returns a function that loads spritesheets. Each sheet is loaded once per
 * Threlte app and shared by everyone asking for the same source.
 */
export const useAnimatedSpriteSheetLoader = () => {
  const { remember } = useCache()
  const textures = useLoader(TextureLoader)
  const files = useLoader(FileLoader)

  return ({ textureUrl, dataUrl = '', rows, columns, totalFrames }: AnimatedSpriteSheetSource) => {
    // Grid props are ignored when there's JSON data, so they mustn't split the cache.
    const keys = dataUrl
      ? [AnimatedSpriteSheet, textureUrl, dataUrl]
      : [AnimatedSpriteSheet, textureUrl, rows, columns, totalFrames]

    return remember(async () => {
      const [texture, file] = await Promise.all([
        textures.load(textureUrl) as PromiseLike<Texture<HTMLImageElement>>,
        dataUrl ? (files.load(dataUrl) as PromiseLike<string | ArrayBuffer>) : undefined
      ])

      if (!dataUrl) {
        const { width, height } = texture.image
        return new AnimatedSpriteSheet(
          texture,
          gridSpriteSheetData(width, height, { rows, columns, totalFrames })
        )
      }

      if (typeof file !== 'string') throw new Error(`${dataUrl} didn't load as text.`)

      let json: SpriteJsonData

      try {
        json = JSON.parse(file)
      } catch (cause) {
        throw new Error(`${dataUrl} isn't valid JSON.`, { cause })
      }

      return new AnimatedSpriteSheet(texture, parseSpriteSheetData(json, dataUrl))
    }, keys)
  }
}

/**
 * Loads a spritesheet to pass to `<AnimatedSpriteMaterial sheet={…}>`, so one
 * sheet can be loaded once and handed to any number of sprites.
 *
 * `current` is `undefined` until the sheet has loaded. While it loads, the
 * closest `<Suspense>` around the component that calls this hook shows its
 * fallback.
 *
 * ```svelte
 * <script>
 *   const sheet = useAnimatedSpriteSheet({ textureUrl: '/player.png', dataUrl: '/player.json' })
 * </script>
 *
 * <AnimatedSpriteMaterial sheet={sheet.current} animation="Idle" />
 * ```
 */
export const useAnimatedSpriteSheet = (
  source: AnimatedSpriteSheetSource
): { readonly current: AnimatedSpriteSheet | undefined } => {
  const load = useAnimatedSpriteSheetLoader()
  const suspend = useSuspense()

  let sheet = $state.raw<AnimatedSpriteSheet>()

  suspend(load(source)).then(
    (loaded) => (sheet = loaded),
    // A surrounding <Suspense> shows the error; without one, it's logged.
    (error) => console.error(error)
  )

  return {
    get current() {
      return sheet
    }
  }
}
