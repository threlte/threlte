import { useTask, useThrelte } from '@threlte/core'
import { untrack } from 'svelte'
import { useSuspense } from '../../suspense/useSuspense.js'
import type { AnimatedSpriteSheet } from './AnimatedSpriteSheet.js'
import { SpritePlayer } from './SpritePlayer.js'
import { useAnimatedSpriteSheetLoader } from './useAnimatedSpriteSheet.svelte.js'
import type { AnimatedSpriteSheetSource } from './types.js'

/** The props `useAnimatedSprite` reads; pass getters so it follows prop changes. */
type AnimatedSpriteState = {
  readonly sheet: AnimatedSpriteSheet | undefined
  readonly source: AnimatedSpriteSheetSource | undefined
  readonly animation: string
  readonly startFrame: number
  readonly endFrame: number | undefined
  readonly autoplay: boolean
  readonly loop: boolean
  readonly fps: number
  /** In milliseconds. */
  readonly delay: number
  readonly onload: (() => void) | undefined
  readonly onstart: (() => void) | undefined
  readonly onend: (() => void) | undefined
  readonly onloop: (() => void) | undefined
}

/**
 * Everything about an animated sprite except drawing it: loading its sheet,
 * playing its animation on Threlte's frame loop, and `play` and `pause`.
 * `showFrame` is called whenever a different frame should be drawn.
 */
export const useAnimatedSprite = (
  props: AnimatedSpriteState,
  showFrame: (sheet: AnimatedSpriteSheet, frame: number) => void
) => {
  const { invalidate } = useThrelte()
  const suspend = useSuspense()
  const loadSheet = useAnimatedSpriteSheetLoader()

  const player = new SpritePlayer({
    get loop() {
      return props.loop
    },
    get fps() {
      return props.fps
    },
    onloop: () => props.onloop?.(),
    onend: () => {
      playQueued = false
      props.onend?.()
    }
  })

  let sheet = $state.raw<AnimatedSpriteSheet>()
  let playing = $state(false)
  let loading: Promise<unknown> = Promise.resolve()
  let loadToken = 0
  /** Whether `play` was called more recently than `pause`, or than the end of playback. */
  let playQueued = false

  const draw = () => {
    if (sheet && player.frame >= 0) {
      showFrame(sheet, player.frame)
      invalidate()
    }
  }

  $effect(() => {
    const token = ++loadToken
    const given = props.sheet
    const source = props.source

    // Read every prop of the source, so changing any of them reloads.
    const { textureUrl, dataUrl, rows, columns, totalFrames } = source ?? {}

    if (given !== undefined || !textureUrl) {
      sheet = given
      loading = Promise.resolve()
      if (given) untrack(() => props.onload?.())
      return
    }

    loading = suspend(
      loadSheet({ textureUrl, dataUrl, rows, columns, totalFrames }).then(
        (loaded) => {
          if (token !== loadToken) return
          sheet = loaded
          props.onload?.()
        },
        (error) => {
          if (token === loadToken) throw error
        }
      )
    )
  })

  // A new sheet or animation starts again from its first frame.
  $effect(() => {
    if (!sheet) return

    const frames = sheet.frames(props.animation, props.startFrame, props.endFrame)
    const { autoplay } = props

    untrack(() => {
      const delay = props.delay / 1000
      player.setFrames(frames, sheet!.durations, delay)
      if (autoplay || playQueued) player.play(delay)
      playing = player.playing
      draw()
      props.onstart?.()
    })
  })

  useTask(
    (delta) => {
      if (player.update(delta)) draw()
      playing = player.playing
    },
    {
      running: () => playing,
      // Only frame changes need a render.
      autoInvalidate: false
    }
  )

  /**
   * Plays the animation, once the spritesheet has loaded.
   */
  const play = async () => {
    playQueued = true

    // Wait for the latest load, even if the source changes meanwhile.
    while (true) {
      const current = loading
      try {
        await current
      } catch (error) {
        if (current === loading) throw error
        continue
      }
      if (current === loading) break
    }

    if (!playQueued) return

    player.play(props.delay / 1000)
    playing = player.playing
  }

  /**
   * Pauses the animation.
   */
  const pause = () => {
    playQueued = false
    player.pause()
    playing = false
  }

  return {
    get sheet() {
      return sheet
    },
    /** The sheet frame on display, or `-1` when there's nothing to show. */
    get frame() {
      return player.frame
    },
    play,
    pause
  }
}
