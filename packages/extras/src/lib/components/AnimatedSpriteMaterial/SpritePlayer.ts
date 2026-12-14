/**
 * Settings and events the player reads whenever it needs them, so they can be
 * getters over a component's props.
 */
type SpritePlayerSettings = {
  /** Restart after the last frame instead of stopping. */
  readonly loop: boolean
  /** Speed for frames without a duration of their own. */
  readonly fps: number
  readonly onloop?: () => void
  readonly onend?: () => void
}

/**
 * Sprite playback: which frame is showing and for how long, with no knowledge of
 * textures or rendering.
 *
 * Time only moves through `update`, so playback follows the frame loop's clock
 * and can catch up on several frames at once after a slow tick.
 */
export class SpritePlayer {
  /** The sheet frame on display, or `-1` when there's nothing to show. */
  frame = -1
  playing = false

  #settings: SpritePlayerSettings
  #frames: readonly number[] = []
  #durations: ArrayLike<number> = []
  #step = 0
  #elapsed = 0
  #ended = false

  constructor(settings: SpritePlayerSettings) {
    this.#settings = settings
  }

  /**
   * Switches to a new sequence of frames and shows the first one; playback
   * carries on if it was running. `delay` is extra time, in seconds, before the
   * first frame's own duration starts counting.
   */
  setFrames(frames: readonly number[], durations: ArrayLike<number>, delay = 0) {
    this.#frames = frames
    this.#durations = durations
    this.#step = 0
    this.#elapsed = -delay
    this.#ended = false
    this.frame = frames[0] ?? -1

    if (frames.length === 0) this.playing = false
  }

  /**
   * Starts playback, waiting `delay` seconds first. It does nothing while already
   * playing, and starts over once a sequence that doesn't loop has ended.
   */
  play(delay = 0) {
    if (this.playing || this.#frames.length === 0) return

    if (this.#ended) {
      this.#step = 0
      this.#ended = false
      this.frame = this.#frames[0]
    }

    this.#elapsed = -delay
    this.playing = true
  }

  pause() {
    this.playing = false
  }

  /**
   * Moves playback forward by `delta` seconds, through as many frames as that
   * covers. Returns whether a different frame is now on display.
   */
  update(delta: number) {
    const previous = this.frame

    if (this.playing) this.#elapsed += delta

    // Events run inside this loop and may switch frames, pause or play, so state is
    // read afresh on every pass.
    while (this.playing) {
      const duration = this.#duration(this.#frames[this.#step])

      if (!(this.#elapsed >= duration)) break

      this.#elapsed -= duration

      if (this.#step < this.#frames.length - 1) {
        this.#step += 1
        this.frame = this.#frames[this.#step]
      } else if (this.#settings.loop) {
        this.#step = 0
        this.frame = this.#frames[0]
        this.#settings.onloop?.()
      } else {
        this.#elapsed = 0
        this.#ended = true
        this.playing = false
        this.#settings.onend?.()
      }
    }

    return this.frame !== previous
  }

  #duration(frame: number) {
    const duration = this.#durations[frame]
    if (duration > 0) return duration

    // A speed of 0, below 0 or infinite holds the frame instead of looping forever.
    const fps = this.#settings.fps
    return fps > 0 && fps < Infinity ? 1 / fps : Infinity
  }
}
