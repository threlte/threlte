import { flushSync } from 'svelte'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  useGamepad,
  type StandardGamepad,
  type StandardXRGamepad
} from '../useGamepad/useGamepad.svelte'

const tasks: (() => void)[] = []
let polls = 0

const xr = vi.hoisted(() => ({
  controllers: [new EventTarget(), new EventTarget()],
  session: { inputSources: [] as XRInputSource[] }
}))

vi.mock('@threlte/core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@threlte/core')>()),
  useTask: (_key: symbol, task: () => void, options: { running: () => boolean }) => {
    tasks.push(() => {
      if (!options.running()) return
      polls += 1
      task()
    })
    return { task: {} }
  },
  useThrelte: () => ({
    renderer: {
      xr: {
        getSession: () => xr.session,
        getController: (index: number) => xr.controllers[index]
      }
    }
  })
}))

const runFrame = () => tasks.forEach((task) => task())

const makeButton = (pressed: boolean) => ({
  pressed,
  touched: pressed,
  value: pressed ? 1 : 0
})

const makePad = (index: number, overrides: Partial<Gamepad> = {}): Gamepad =>
  ({
    id: 'pad',
    index,
    mapping: 'standard',
    buttons: [makeButton(true)],
    axes: [1, 0, 0, 0],
    ...overrides
  }) as unknown as Gamepad

const disconnect = (gamepad: Gamepad) =>
  window.dispatchEvent(
    Object.assign(new Event('gamepaddisconnected'), { gamepad: gamepad as Gamepad })
  )

describe('useGamepad', () => {
  beforeEach(() => {
    tasks.length = 0
    polls = 0
    xr.session.inputSources.length = 0
  })

  it('releases held buttons and sticks when the gamepad disconnects', () => {
    const pad = makePad(0)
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
    disconnect(pad)
    runFrame()

    expect(gamepad.connected.current).toBe(false)
    expect(gamepad.button('clusterBottom').pressed).toBe(false)
    expect(gamepad.button('clusterBottom').justReleased).toBe(true)
    expect(gamepad.stick('leftStick').x).toBe(0)

    runFrame()

    expect(gamepad.button('clusterBottom').justReleased).toBe(false)

    // Release emitted (frame 2) and transient flags cleared (frame 3): the task
    // must stop polling now.
    expect(polls).toBe(3)
    runFrame()
    expect(polls).toBe(3)

    // Reconnecting resumes polling and button tracking.
    getGamepads.mockReturnValue([pad])
    window.dispatchEvent(new Event('gamepadconnected'))
    runFrame()

    expect(gamepad.connected.current).toBe(true)
    expect(gamepad.button('clusterBottom').pressed).toBe(true)
    expect(polls).toBe(4)

    cleanup()
    getGamepads.mockRestore()
  })

  it('ignores the disconnect of another gamepad of the same model', () => {
    const pad = makePad(0)
    const other = makePad(1, { buttons: [makeButton(false)], axes: [0, 0, 0, 0] })
    const getGamepads = vi.spyOn(navigator, 'getGamepads').mockReturnValue([pad, other])

    let gamepad!: StandardGamepad
    const cleanup = $effect.root(() => {
      gamepad = useGamepad()
    })
    flushSync()
    runFrame()

    disconnect(other)
    runFrame()

    expect(gamepad.connected.current).toBe(true)
    expect(gamepad.button('clusterBottom').pressed).toBe(true)

    cleanup()
    getGamepads.mockRestore()
  })

  it('releases held buttons and sticks when an XR controller disconnects', () => {
    const pad = makePad(0, { axes: [0.8, 0, 0, 0] })
    const source = { handedness: 'right', gamepad: pad } as unknown as XRInputSource
    xr.session.inputSources.push(source)

    let gamepad!: StandardXRGamepad
    const cleanup = $effect.root(() => {
      gamepad = useGamepad({ xr: true, hand: 'right' })
    })
    flushSync()
    runFrame()

    expect(gamepad.button('trigger').pressed).toBe(true)
    expect(gamepad.stick('touchpad').x).toBe(0.8)

    xr.session.inputSources.length = 0
    xr.controllers[0].dispatchEvent(Object.assign(new Event('disconnected'), { data: source }))
    runFrame()

    expect(gamepad.connected.current).toBe(false)
    expect(gamepad.button('trigger').pressed).toBe(false)
    expect(gamepad.button('trigger').justReleased).toBe(true)
    expect(gamepad.stick('touchpad').x).toBe(0)

    runFrame()

    expect(gamepad.button('trigger').justReleased).toBe(false)
    expect(polls).toBe(3)
    runFrame()
    expect(polls).toBe(3)

    // Reconnecting resumes polling and button tracking.
    xr.session.inputSources.push(source)
    xr.controllers[0].dispatchEvent(Object.assign(new Event('connected'), { data: source }))
    runFrame()

    expect(gamepad.connected.current).toBe(true)
    expect(gamepad.button('trigger').pressed).toBe(true)
    expect(polls).toBe(4)

    cleanup()
  })
})
