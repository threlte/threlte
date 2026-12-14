import type { Props } from '@threlte/core'
import { Material } from 'three'
import type { AnimatedSpriteSheet } from './AnimatedSpriteSheet.js'

export interface Frame {
  frame: { x: number; y: number; w: number; h: number }
  spriteSourceSize: { x: number; y: number; w: number; h: number }
  sourceSize: { w: number; h: number }
  rotated?: boolean
  trimmed?: boolean
  duration?: number
}

interface FrameTag {
  name: string
  from: number
  to: number
  direction: string
}

interface SpriteJsonMeta {
  app: string
  image: string
  version: string
  format: string
  size: { w: number; h: number }
  scale: number | string
  frameTags?: FrameTag[]
}

export interface SpriteJsonHashData {
  frames: Record<string, Frame>
  meta: SpriteJsonMeta
}

export interface SpriteJsonArrayData {
  frames: (Frame & { filename: string })[]
  meta: SpriteJsonMeta
}

/** Aseprite JSON data, in the hash or the array format. */
export type SpriteJsonData = SpriteJsonHashData | SpriteJsonArrayData

/** Where a spritesheet comes from: an image, plus JSON data or a grid layout. */
export interface AnimatedSpriteSheetSource {
  /** The URL of the spritesheet image. */
  textureUrl: string

  /**
   * The URL of the spritesheet's JSON data, in Aseprite's hash or array format.
   * Without it, frames are laid out on a grid described by `rows`, `columns`
   * and `totalFrames`.
   * @default ''
   */
  dataUrl?: string

  /**
   * The number of frames on the spritesheet. Only used without `dataUrl`.
   * @default rows * columns
   */
  totalFrames?: number

  /**
   * The number of rows on the spritesheet. Only used without `dataUrl`.
   * @default 1
   */
  rows?: number

  /**
   * The number of columns on the spritesheet. Only used without `dataUrl`.
   * @default totalFrames, a single row
   */
  columns?: number
}

type FromUrls = AnimatedSpriteSheetSource & { sheet?: never }

type FromSheet = {
  /**
   * A spritesheet from `useAnimatedSpriteSheet` (its `current`), in place of
   * `textureUrl` and the props that go with it. Nothing is shown while it's
   * `undefined`.
   */
  sheet: AnimatedSpriteSheet | undefined
} & { [Key in keyof AnimatedSpriteSheetSource]?: never }

export interface AnimatedSpriteOptions {
  /**
   * The name of the frame tag in the JSON data to play, in the tag's direction
   * (forward, reverse, pingpong or pingpong_reverse). When no tag matches, every
   * frame between `startFrame` and `endFrame` is played.
   * @default ''
   */
  animation?: string

  /**
   * Restarts the animation after its last frame. When `false`, playback stops
   * on the last frame and `onend` fires.
   * @default true
   */
  loop?: boolean

  /**
   * Starts playing as soon as the spritesheet has loaded.
   * @default true
   */
  autoplay?: boolean

  /**
   * Playback speed in frames per second, for frames that don't define their
   * own `duration` in the JSON data.
   * @default 10
   */
  fps?: number

  /**
   * The texture filter used for the spritesheet. `'nearest'` keeps pixel art
   * crisp, `'linear'` smooths it.
   * @default 'nearest'
   */
  filter?: 'nearest' | 'linear'

  /**
   * Pixels with an alpha value below this are discarded, in shadows too.
   * @see https://threejs.org/docs/#api/en/materials/Material.alphaTest
   * @default 0.1
   */
  alphaTest?: number

  /**
   * Time in milliseconds to wait before playback starts.
   * @default 0
   */
  delay?: number

  /**
   * Whether the material is rendered with transparency.
   * @default true
   */
  transparent?: boolean

  /**
   * Mirrors the sprite horizontally.
   * @default false
   */
  flipX?: boolean

  /**
   * The first frame to play. Ignored when `animation` matches a frame tag.
   * @default 0
   */
  startFrame?: number

  /**
   * The last frame to play. Ignored when `animation` matches a frame tag.
   * @default the last frame of the spritesheet
   */
  endFrame?: number

  /** Called once the spritesheet image and data have loaded. */
  onload?: () => void

  /** Called whenever an animation is set and restarts from its first frame. */
  onstart?: () => void

  /**
   * Called when an animation that doesn't loop has shown its last frame for
   * that frame's duration; playback stops on that frame.
   */
  onend?: () => void

  /** Called each time a looping animation wraps back to its first frame. */
  onloop?: () => void
}

export type AnimatedSpriteProps = Props<Material> & AnimatedSpriteOptions & (FromUrls | FromSheet)
