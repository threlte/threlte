import { flushSync } from 'svelte'
import { describe, expect, it, vi } from 'vitest'
import { useGamepad, type StandardGamepad } from '../useGamepad/useGamepad.svelte'

const tasks: (() => void)[] = []

vi.mock('@threlte/core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@threlte/core')>()),
  useTask: (_key: symbol, task: () => void, options: { running: () => boolean }) => {
    tasks.push(() => options.running() && task())
    return { task: {} }
  }
}))

const runFrame = () => tasks.forEach((task) => task())

describe('useGamepad', () => {
  it('releases held buttons and sticks when the gamepad disconnects', () => {
    const button = { pressed: true, touched: true, value: 1 }
    const pad = {
      id: 'pad',
      index: 0,
      mapping: 'standard',
      buttons: [button],
      axes: [1, 0, 0, 0]
    } as unknown as Gamepad
    const getGamepads = vi.spyOn(navigator, 'getGamepads').mockReturnValue([pad])

    let gamepad!: StandardGamepad
    const cleanup = $effect.root(() => {
      gamepad = useGamepad()
    })
    flushSync()
    runFrame()

    expect(gamepad.button('clusterBottom').pressed).toBe(true)
    expect(gamepad.stick('leftStick').x).toBe(1)

    getGamepads.mockReturnValue([null])
    window.dispatchEvent(
      Object.assign(new Event('gamepaddisconnected'), { gamepad: pad as Gamepad })
    )
    runFrame()

    expect(gamepad.connected.current).toBe(false)
    expect(gamepad.button('clusterBottom').pressed).toBe(false)
    expect(gamepad.button('clusterBottom').justReleased).toBe(true)
    expect(gamepad.stick('leftStick').x).toBe(0)

    runFrame()

    expect(gamepad.button('clusterBottom').justReleased).toBe(false)

    cleanup()
    getGamepads.mockRestore()
  })
})
