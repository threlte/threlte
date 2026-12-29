import { describe, expect, it, vi } from 'vitest'
import { SpritePlayer } from '../SpritePlayer.js'

const setup = (settings: { loop?: boolean; fps?: number } = {}) => {
  const onloop = vi.fn()
  const onend = vi.fn()
  const player = new SpritePlayer({
    loop: settings.loop ?? true,
    fps: settings.fps ?? 10,
    onloop,
    onend
  })
  return { player, onloop, onend }
}

/** Frame durations in seconds; NaN falls back to fps. */
const durations = (...seconds: number[]) => new Float32Array(seconds)

describe('SpritePlayer', () => {
  it('shows the first frame of new frames without playing', () => {
    const { player } = setup()
    player.setFrames([3, 4, 5], durations(NaN, NaN, NaN, NaN, NaN, NaN))
    expect(player.frame).toBe(3)
    expect(player.playing).toBe(false)
    expect(player.update(10)).toBe(false)
    expect(player.frame).toBe(3)
  })

  it('shows each frame for its own duration', () => {
    const { player } = setup()
    player.setFrames([0, 1], durations(0.1, 2))
    player.play()

    // The first frame holds for its own 0.1s, not for the next frame's 2s.
    expect(player.update(0.09)).toBe(false)
    expect(player.update(0.02)).toBe(true)
    expect(player.frame).toBe(1)

    expect(player.update(1.9)).toBe(false)
    expect(player.update(0.1)).toBe(true)
    expect(player.frame).toBe(0)
  })

  it('uses fps for frames without a duration', () => {
    const { player } = setup({ fps: 4 })
    player.setFrames([0, 1], durations(NaN, NaN))
    player.play()
    player.update(0.24)
    expect(player.frame).toBe(0)
    player.update(0.02)
    expect(player.frame).toBe(1)
  })

  it('catches up on several frames in one slow update', () => {
    const { player, onloop } = setup()
    player.setFrames([0, 1, 2, 3], durations(0.025, 0.025, 0.025, 0.025))
    player.play()

    // 1/30s covers one frame plus a bit: the remainder carries over.
    player.update(1 / 30)
    expect(player.frame).toBe(1)
    player.update(1 / 30)
    expect(player.frame).toBe(2)

    // A long stall moves through the whole loop, wrapping as it goes.
    // 2 → 3 → 0 → 1 → 2 → 3
    player.update(0.11)
    expect(player.frame).toBe(3)
    expect(onloop).toHaveBeenCalledTimes(1)
  })

  it('wraps and calls onloop when it goes back to the first frame', () => {
    const { player, onloop } = setup()
    player.setFrames([0, 1], durations(1, 1))
    player.play()
    player.update(1)
    expect(onloop).not.toHaveBeenCalled()
    player.update(1)
    expect(player.frame).toBe(0)
    expect(onloop).toHaveBeenCalledTimes(1)
  })

  it('stops on the last frame after its duration when not looping', () => {
    const { player, onend } = setup({ loop: false })
    player.setFrames([0, 1], durations(1, 1))
    player.play()
    player.update(1)
    expect(player.frame).toBe(1)
    expect(onend).not.toHaveBeenCalled()

    player.update(1)
    expect(player.frame).toBe(1)
    expect(player.playing).toBe(false)
    expect(onend).toHaveBeenCalledTimes(1)

    // Playing again starts over.
    player.play()
    expect(player.frame).toBe(0)
    expect(player.playing).toBe(true)
  })

  it('ends a single frame that does not loop', () => {
    const { player, onend } = setup({ loop: false })
    player.setFrames([7], durations(...new Array(7).fill(NaN), 0.5))
    player.play()
    player.update(0.5)
    expect(onend).toHaveBeenCalledTimes(1)
    expect(player.frame).toBe(7)
  })

  it('waits for the delay before the first frame starts counting', () => {
    const { player } = setup()
    player.setFrames([0, 1], durations(0.1, 0.1))
    player.play(0.5)
    player.update(0.55)
    expect(player.frame).toBe(0)
    player.update(0.06)
    expect(player.frame).toBe(1)
  })

  it('resumes where it paused without starting over', () => {
    const { player } = setup()
    player.setFrames([0, 1, 2], durations(1, 1, 1))
    player.play()
    player.update(1)
    player.pause()
    expect(player.update(5)).toBe(false)
    expect(player.frame).toBe(1)

    player.play()
    expect(player.frame).toBe(1)
    player.update(1)
    expect(player.frame).toBe(2)
  })

  it('does nothing when played while playing', () => {
    const { player } = setup()
    player.setFrames([0, 1], durations(1, 1))
    player.play()
    player.update(0.5)
    player.play(10)
    player.update(0.5)
    expect(player.frame).toBe(1)
  })

  it('keeps playing through new frames', () => {
    const { player } = setup()
    player.setFrames([0, 1], durations(1, 1, 1, 1))
    player.play()
    player.setFrames([2, 3], durations(1, 1, 1, 1))
    expect(player.frame).toBe(2)
    player.update(1)
    expect(player.frame).toBe(3)
  })

  it('lets events switch frames mid-update', () => {
    const { player, onend } = setup({ loop: false })
    onend.mockImplementation(() => {
      player.setFrames([5, 6], durations(1, 1, 1, 1, 1, 1, 1))
      player.play()
    })
    player.setFrames([0], durations(1, 1, 1, 1, 1, 1, 1))
    player.play()

    // Time left over when a sequence ends doesn't carry into the next one.
    expect(player.update(2)).toBe(true)
    expect(player.frame).toBe(5)
  })

  it.each([0, -10, Infinity, NaN])('holds the frame when fps is %s', (fps) => {
    const { player, onloop } = setup({ fps })
    player.setFrames([0, 1], durations(NaN, NaN))
    player.play()
    expect(player.update(100)).toBe(false)
    expect(player.frame).toBe(0)
    expect(onloop).not.toHaveBeenCalled()
  })

  it('has nothing to show or play without frames', () => {
    const { player } = setup()
    player.setFrames([], durations())
    player.play()
    expect(player.frame).toBe(-1)
    expect(player.playing).toBe(false)
  })
})
