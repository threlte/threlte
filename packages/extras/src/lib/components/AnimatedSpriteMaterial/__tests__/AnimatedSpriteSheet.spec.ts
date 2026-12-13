import { describe, expect, it, vi } from 'vitest'
import { NearestFilter, LinearFilter, SRGBColorSpace, Texture } from 'three'
import {
  AnimatedSpriteSheet,
  gridSpriteSheetData,
  parseSpriteSheetData,
  tagFrames
} from '../AnimatedSpriteSheet.js'
import type { Frame, SpriteJsonHashData } from '../types.js'

const frame = (x: number, y: number, w: number, h: number, duration?: number): Frame => ({
  frame: { x, y, w, h },
  spriteSourceSize: { x: 0, y: 0, w, h },
  sourceSize: { w, h },
  duration
})

const meta = (w: number, h: number, frameTags: SpriteJsonHashData['meta']['frameTags'] = []) => ({
  app: 'aseprite',
  image: 'sheet.png',
  version: '1',
  format: 'RGBA8888',
  size: { w, h },
  scale: '1',
  frameTags
})

const rect = (rects: Float32Array, i: number) => Array.from(rects.subarray(i * 4, i * 4 + 4))

describe('parseSpriteSheetData', () => {
  it('reads hash data, placing frames where the data puts them', () => {
    // A packed 64×32 sheet: a wide frame, then two small ones stacked.
    const data = parseSpriteSheetData({
      frames: {
        'a.png': frame(0, 0, 32, 32, 100),
        'b.png': frame(32, 0, 16, 16),
        'c.png': frame(32, 16, 16, 16, 50)
      },
      meta: meta(64, 32)
    })

    expect(data.width).toBe(64)
    expect(rect(data.rects, 0)).toEqual([0, 0, 0.5, 1])
    // Top half of the image is the upper half of v.
    expect(rect(data.rects, 1)).toEqual([0.5, 0.5, 0.25, 0.5])
    expect(rect(data.rects, 2)).toEqual([0.5, 0, 0.25, 0.5])
    expect(Array.from(data.durations)).toEqual([expect.closeTo(0.1), NaN, expect.closeTo(0.05)])
  })

  it('reads array data', () => {
    const data = parseSpriteSheetData({
      frames: [
        { filename: 'a', ...frame(0, 0, 8, 8) },
        { filename: 'b', ...frame(8, 0, 8, 8) }
      ],
      meta: meta(16, 8)
    })
    expect(rect(data.rects, 1)).toEqual([0.5, 0, 0.5, 1])
  })

  it('reads frame tags, clamped to the frames there are', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const data = parseSpriteSheetData({
      frames: { a: frame(0, 0, 8, 8), b: frame(8, 0, 8, 8) },
      meta: meta(16, 8, [
        { name: 'Idle', from: 0, to: 9, direction: 'pingpong' },
        { name: 'Odd', from: 0, to: 1, direction: 'sideways' }
      ])
    })

    expect(warn).toHaveBeenCalledOnce()
    expect(data.tags.get('Idle')).toEqual({ from: 0, to: 1, direction: 'pingpong' })
    expect(data.tags.get('Odd')?.direction).toBe('forward')
    warn.mockRestore()
  })

  it('warns about trimmed frames', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    parseSpriteSheetData({
      frames: { a: { ...frame(0, 0, 8, 8), trimmed: true } },
      meta: meta(8, 8)
    })
    expect(warn).toHaveBeenCalledOnce()
    warn.mockRestore()
  })
})

describe('gridSpriteSheetData', () => {
  it('reads a grid left to right, top to bottom', () => {
    const data = gridSpriteSheetData(64, 64, { rows: 2, columns: 2, totalFrames: 3 })
    expect(data.durations.length).toBe(3)
    expect(rect(data.rects, 0)).toEqual([0, 0.5, 0.5, 0.5])
    expect(rect(data.rects, 1)).toEqual([0.5, 0.5, 0.5, 0.5])
    expect(rect(data.rects, 2)).toEqual([0, 0, 0.5, 0.5])
  })

  it('makes a single row from totalFrames alone', () => {
    const data = gridSpriteSheetData(40, 10, { totalFrames: 4 })
    expect(rect(data.rects, 3)).toEqual([0.75, 0, 0.25, 1])
  })

  it('counts rows × columns when totalFrames is missing', () => {
    expect(gridSpriteSheetData(8, 8, { rows: 2, columns: 3 }).durations.length).toBe(6)
  })
})

describe('tagFrames', () => {
  it('orders frames for each direction', () => {
    expect(tagFrames(2, 5, 'forward')).toEqual([2, 3, 4, 5])
    expect(tagFrames(2, 5, 'reverse')).toEqual([5, 4, 3, 2])
    expect(tagFrames(2, 5, 'pingpong')).toEqual([2, 3, 4, 5, 4, 3])
    expect(tagFrames(2, 5, 'pingpong_reverse')).toEqual([5, 4, 3, 2, 3, 4])
    expect(tagFrames(4, 4, 'pingpong')).toEqual([4])
  })
})

describe('AnimatedSpriteSheet', () => {
  const sheet = () =>
    new AnimatedSpriteSheet(
      new Texture(),
      parseSpriteSheetData({
        frames: { a: frame(0, 0, 8, 8), b: frame(8, 0, 8, 8), c: frame(16, 0, 8, 8) },
        meta: meta(24, 8, [{ name: 'Walk', from: 1, to: 2, direction: 'forward' }])
      })
    )

  it('finds frames by tag, or by range when no tag matches', () => {
    const s = sheet()
    expect(s.frames('Walk')).toEqual([1, 2])
    expect(s.frames('', 0, 1)).toEqual([0, 1])
    expect(s.frames('Missing')).toEqual([0, 1, 2])
    expect(s.frames('', 5, 99)).toEqual([2])
  })

  it('shares one texture per filter and disposes it when nobody uses it', () => {
    const s = sheet()
    const a = s.acquireTexture('nearest')
    const b = s.acquireTexture('nearest')
    const linear = s.acquireTexture('linear')

    expect(a).toBe(b)
    expect(a).not.toBe(s.source)
    expect(a.magFilter).toBe(NearestFilter)
    expect(a.colorSpace).toBe(SRGBColorSpace)
    expect(linear.magFilter).toBe(LinearFilter)

    const dispose = vi.fn()
    a.addEventListener('dispose', dispose)
    s.releaseTexture('nearest')
    expect(dispose).not.toHaveBeenCalled()
    s.releaseTexture('nearest')
    expect(dispose).toHaveBeenCalledOnce()

    expect(s.acquireTexture('nearest')).not.toBe(a)
  })
})
