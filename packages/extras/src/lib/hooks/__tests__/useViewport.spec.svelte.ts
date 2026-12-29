import { flushSync } from 'svelte'
import { writable } from 'svelte/store'
import { PerspectiveCamera } from 'three'
import { describe, expect, it, vi } from 'vitest'
import { useViewport } from '../useViewport.svelte'

const camera = new PerspectiveCamera()
const tasks: (() => void)[] = []

vi.mock('@threlte/core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@threlte/core')>()),
  useTask: (task: () => void) => tasks.push(task),
  useThrelte: () => ({
    camera: writable(camera),
    size: writable({ width: 800, height: 600 }),
    renderStage: {},
    scheduler: { createStage: () => ({}) }
  })
}))

const setup = (run: () => void) => {
  tasks.length = 0
  camera.position.set(0, 0, 10)
  const cleanup = $effect.root(run)
  flushSync()
  return cleanup
}

describe('useViewport', () => {
  it('updates every instance when the camera moves', () => {
    let first!: ReturnType<typeof useViewport>
    let second!: ReturnType<typeof useViewport>
    const cleanup = setup(() => {
      first = useViewport()
      second = useViewport()
    })

    camera.position.set(0, 0, 20)
    tasks.forEach((task) => task())

    expect(first.current.distance).toBe(20)
    expect(second.current.distance).toBe(20)

    cleanup()
  })

  it('measures each instance from its own target', () => {
    let withTarget!: ReturnType<typeof useViewport>
    let withoutTarget!: ReturnType<typeof useViewport>
    const cleanup = setup(() => {
      withTarget = useViewport([0, 0, 4])
      withoutTarget = useViewport()
    })

    expect(withTarget.current.distance).toBe(6)
    expect(withoutTarget.current.distance).toBe(10)

    cleanup()
  })
})
