import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { flushSync } from 'svelte'
import { useMeasure } from '../useMeasure.svelte.js'

const nextFrame = () => new Promise(requestAnimationFrame)

const createElement = (width: number, height: number) => {
  const element = document.createElement('div')
  element.style.cssText = `width: ${width}px; height: ${height}px;`
  document.body.append(element)

  let client = { width, height }
  let rect = { width, height }

  const clientWidth = vi.fn(() => client.width)
  const clientHeight = vi.fn(() => client.height)
  Object.defineProperties(element, {
    clientWidth: { get: clientWidth, configurable: true },
    clientHeight: { get: clientHeight, configurable: true }
  })
  const getBoundingClientRect = vi
    .spyOn(element, 'getBoundingClientRect')
    .mockImplementation(() => DOMRect.fromRect({ x: 0, y: 0, ...rect }))

  return {
    element,
    clientWidth,
    getBoundingClientRect,
    setSize: (nextWidth: number, nextHeight: number) => {
      client = { width: Math.round(nextWidth), height: Math.round(nextHeight) }
      rect = { width: nextWidth, height: nextHeight }
    }
  }
}

const settledMeasure = async (width = 100, height = 100) => {
  const mock = createElement(width, height)
  let measure!: ReturnType<typeof useMeasure>
  const destroy = $effect.root(() => {
    measure = useMeasure(mock.element)
  })
  flushSync()

  await nextFrame()
  await nextFrame()
  vi.advanceTimersByTime(250)
  measure.shouldUpdateSize()

  mock.clientWidth.mockClear()
  mock.getBoundingClientRect.mockClear()

  return { ...mock, measure, destroy }
}

describe('useMeasure', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('reads the initial size', () => {
    const { element } = createElement(120, 80)
    let measure!: ReturnType<typeof useMeasure>
    const destroy = $effect.root(() => {
      measure = useMeasure(element)
    })

    expect(measure.size.current).toEqual({ width: 120, height: 80 })
    destroy()
  })

  it('does not read layout outside of a resize phase', async () => {
    const { measure, clientWidth, getBoundingClientRect, setSize, destroy } =
      await settledMeasure()

    setSize(150, 100)
    expect(measure.shouldUpdateSize()).toBe(false)
    expect(clientWidth).not.toHaveBeenCalled()
    expect(getBoundingClientRect).not.toHaveBeenCalled()
    destroy()
  })

  it('picks up a size change in the same frame as a window resize event', async () => {
    const { measure, setSize, destroy } = await settledMeasure()

    setSize(150, 120)
    window.dispatchEvent(new Event('resize'))

    expect(measure.shouldUpdateSize()).toBe(true)
    expect(measure.size.current).toEqual({ width: 150, height: 120 })
    destroy()
  })

  it('closes the resize phase 250ms after the last window resize event', async () => {
    const { measure, setSize, destroy } = await settledMeasure()

    window.dispatchEvent(new Event('resize'))
    vi.advanceTimersByTime(250)

    setSize(150, 120)
    expect(measure.shouldUpdateSize()).toBe(false)
    destroy()
  })

  it('extends the resize phase on every window resize event', async () => {
    const { measure, setSize, destroy } = await settledMeasure()

    window.dispatchEvent(new Event('resize'))
    vi.advanceTimersByTime(200)
    window.dispatchEvent(new Event('resize'))
    vi.advanceTimersByTime(200)

    setSize(150, 120)
    expect(measure.shouldUpdateSize()).toBe(true)
    destroy()
  })

  it('does not report a change during a resize phase when the size is unchanged', async () => {
    const { measure, destroy } = await settledMeasure()

    window.dispatchEvent(new Event('resize'))

    expect(measure.shouldUpdateSize()).toBe(false)
    destroy()
  })

  it('picks up a subpixel change reported by the resize observer', async () => {
    const { element, measure, setSize, destroy } = await settledMeasure()

    setSize(100.5, 100)
    element.style.width = '150px'
    await nextFrame()
    await nextFrame()

    expect(measure.size.current).toEqual({ width: 100.5, height: 100 })
    expect(measure.shouldUpdateSize()).toBe(true)
    destroy()
  })

  it('stops listening for window resize events when destroyed', async () => {
    const { measure, setSize, destroy } = await settledMeasure()

    destroy()
    window.dispatchEvent(new Event('resize'))

    setSize(150, 120)
    expect(measure.shouldUpdateSize()).toBe(false)
  })
})
