import {
  ClampToEdgeWrapping,
  LinearFilter,
  NearestFilter,
  SRGBColorSpace,
  type Texture
} from 'three'
import type { Frame, SpriteJsonData } from './types.js'

type SpriteFilter = 'nearest' | 'linear'

type SpriteDirection = 'forward' | 'reverse' | 'pingpong' | 'pingpong_reverse'

type SpriteTag = {
  from: number
  to: number
  direction: SpriteDirection
}

/**
 * A spritesheet's frames, independent of any texture: what `AnimatedSpriteSheet`
 * is built from. Use `parseSpriteSheetData` or `gridSpriteSheetData` to make one.
 */
type SpriteSheetData = {
  /** Width and height of the sheet image, in pixels. */
  width: number
  height: number
  /**
   * Each frame's area of the image as UV coordinates, four numbers per frame:
   * left, bottom, width, height.
   */
  rects: Float32Array
  /** Each frame's duration in seconds; `NaN` where playback's `fps` applies. */
  durations: Float32Array
  tags: Map<string, SpriteTag>
}

const directions = new Set<string>(['forward', 'reverse', 'pingpong', 'pingpong_reverse'])

const clampFrame = (frame: number, count: number) =>
  Math.min(Math.max(Math.trunc(frame), 0), count - 1)

/**
 * Reads Aseprite JSON data, in the hash or the array format. Frame tags become
 * named animations; frames are placed wherever the data says they are, so packed
 * sheets work as well as grids.
 */
export const parseSpriteSheetData = (json: SpriteJsonData, source = 'sprite data') => {
  const frames: Frame[] = Array.isArray(json.frames) ? json.frames : Object.values(json.frames)
  const { w: width, h: height } = json.meta.size
  const rects = new Float32Array(frames.length * 4)
  const durations = new Float32Array(frames.length)

  frames.forEach(({ frame, duration, trimmed, rotated }, i) => {
    if (trimmed || rotated) {
      console.warn(
        `${source}: frame ${i} is ${rotated ? 'rotated' : 'trimmed'}, which isn't supported; export the sheet without trimming or rotation.`
      )
    }

    rects[i * 4] = frame.x / width
    // Textures are flipped, so v runs from the bottom of the image.
    rects[i * 4 + 1] = 1 - (frame.y + frame.h) / height
    rects[i * 4 + 2] = frame.w / width
    rects[i * 4 + 3] = frame.h / height
    durations[i] = duration && duration > 0 ? duration / 1000 : NaN
  })

  const tags = new Map<string, SpriteTag>()

  for (const tag of json.meta.frameTags ?? []) {
    let direction = tag.direction as SpriteDirection

    if (!directions.has(direction)) {
      console.warn(`${source}: frame tag direction "${tag.direction}" is not supported.`)
      direction = 'forward'
    }

    tags.set(tag.name, {
      from: clampFrame(tag.from, frames.length),
      to: clampFrame(tag.to, frames.length),
      direction
    })
  }

  return { width, height, rects, durations, tags } satisfies SpriteSheetData
}

type SpriteGridOptions = {
  /** @default 1 */
  rows?: number
  /** @default `totalFrames`, a single row */
  columns?: number
  /** @default `rows * columns` */
  totalFrames?: number
}

/**
 * Describes a sheet whose frames are laid out on a grid, read left to right and
 * top to bottom.
 */
export const gridSpriteSheetData = (
  width: number,
  height: number,
  { rows = 1, columns, totalFrames }: SpriteGridOptions = {}
) => {
  const count = totalFrames || rows * (columns ?? 0)
  const cols = columns || count
  const rects = new Float32Array(count * 4)

  for (let i = 0; i < count; i += 1) {
    const row = Math.floor(i / cols)
    rects[i * 4] = (i % cols) / cols
    rects[i * 4 + 1] = 1 - (row + 1) / rows
    rects[i * 4 + 2] = 1 / cols
    rects[i * 4 + 3] = 1 / rows
  }

  return {
    width,
    height,
    rects,
    durations: new Float32Array(count).fill(NaN),
    tags: new Map()
  } satisfies SpriteSheetData
}

/**
 * The frames to show, in order, for one pass of a tag: pingpong goes there and
 * back without repeating the turning frames.
 */
export const tagFrames = (from: number, to: number, direction: SpriteDirection) => {
  const there: number[] = []
  for (let i = from; i <= Math.max(from, to); i += 1) there.push(i)

  const back = there.slice(1, -1).reverse()

  switch (direction) {
    case 'forward':
      return there
    case 'reverse':
      return there.reverse()
    case 'pingpong':
      return [...there, ...back]
    case 'pingpong_reverse':
      return [...there.reverse(), ...back.reverse()]
  }
}

/**
 * A loaded spritesheet: its image and frame data. One sheet can be shared by any
 * number of sprites, which then share its texture too.
 */
export class AnimatedSpriteSheet {
  readonly width: number
  readonly height: number
  readonly frameCount: number
  readonly rects: Float32Array
  readonly durations: Float32Array
  readonly tags: ReadonlyMap<string, SpriteTag>

  /** The loaded image; the sheet's textures are copies, so this is never changed. */
  readonly source: Texture

  #textures = new Map<SpriteFilter, { texture: Texture; users: number }>()

  constructor(source: Texture, data: SpriteSheetData) {
    this.source = source
    this.width = data.width
    this.height = data.height
    this.rects = data.rects
    this.durations = data.durations
    this.tags = data.tags
    this.frameCount = data.durations.length
  }

  /**
   * The frames for an animation: a frame tag's, or when no tag has that name,
   * those from `startFrame` to `endFrame`.
   */
  frames(animation = '', startFrame = 0, endFrame?: number) {
    if (this.frameCount === 0) return []

    const tag = this.tags.get(animation)

    if (tag) return tagFrames(tag.from, tag.to, tag.direction)

    return tagFrames(
      clampFrame(startFrame, this.frameCount),
      clampFrame(endFrame ?? this.frameCount - 1, this.frameCount),
      'forward'
    )
  }

  /**
   * A texture of the sheet set up for sprites, shared by everyone using the same
   * filter. Hand it back with `releaseTexture` when done; it's disposed once
   * nobody uses it.
   */
  acquireTexture(filter: SpriteFilter) {
    let entry = this.#textures.get(filter)

    if (entry === undefined) {
      const texture = this.source.clone()
      texture.colorSpace = SRGBColorSpace
      texture.generateMipmaps = false
      texture.premultiplyAlpha = false
      texture.wrapS = texture.wrapT = ClampToEdgeWrapping
      texture.magFilter = texture.minFilter = filter === 'nearest' ? NearestFilter : LinearFilter
      texture.needsUpdate = true
      entry = { texture, users: 0 }
      this.#textures.set(filter, entry)
    }

    entry.users += 1
    return entry.texture
  }

  releaseTexture(filter: SpriteFilter) {
    const entry = this.#textures.get(filter)

    if (entry && --entry.users === 0) {
      entry.texture.dispose()
      this.#textures.delete(filter)
    }
  }
}
