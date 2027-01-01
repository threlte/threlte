import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { flushSync } from 'svelte'
import { useMeasure } from '../useMeasure.svelte.js'

const resizePhaseDuration = 250

const createElement = (width: string, height: string) => {
  const element = document.createElement('div')
  element.style.cssText = `width: ${width}; height: ${height};`
  document.body.append(element)
  return element
}

const measureElement = (element: HTMLElement) => {
  let measure!: ReturnType<typeof useMeasure>
  const destroy = $effect.root(() => {
    measure = useMeasure(element)
  })
  flushSync()
  return { measure, destroy }
}

/**
 * Resolves after the ResizeObserver callbacks for the element have run. A
 * ResizeObserver created after useMeasure's is notified after it in the same
 * delivery.
 */
const resizeObserved = (element: HTMLElement) =>
  new Promise<void>((resolve) => {
    const observer = new ResizeObserver(() => {
      observer.disconnect()
      resolve()
    })
    observer.observe(element)
  })

/**
 * Lets the initial ResizeObserver callback run and closes the resize phase it
 * opens, so each test starts from the steady state.
 */
const settledMeasure = async () => {
  const element = createElement('100px', '100px')
  const { measure, destroy } = measureElement(element)

  await resizeObserved(element)
  measure.shouldUpdateSize()
  vi.advanceTimersByTime(resizePhaseDuration)

  return { element, measure, destroy }
}

/**
 * Dispatches window resize the way the browser does during a window drag:
 * before the next animation frame and before the ResizeObserver reports the
 * new layout. Both are synchronous here, so the observer cannot run in between.
 */
const windowResize = () => window.dispatchEvent(new Event('resize'))

describe('useMeasure', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('reads the initial size', () => {
    const element = createElement('120px', '80px')
    const { measure, destroy } = measureElement(element)

    expect(measure.size.current).toEqual({ width: 120, height: 80 })
    destroy()
  })

  it('keeps the same size when measurements find unchanged dimensions', async () => {
    const element = createElement('100px', '100px')
    const { measure, destroy } = measureElement(element)
    const initialSize = measure.size.current

    await resizeObserved(element)
    expect(measure.size.current).toBe(initialSize)

    measure.shouldUpdateSize()
    expect(measure.size.current).toBe(initialSize)
    destroy()
  })

  it('does not read layout outside of a resize phase', async () => {
    const { element, measure, destroy } = await settledMeasure()
    const getBoundingClientRect = vi.spyOn(element, 'getBoundingClientRect')

    element.style.width = '150px'

    expect(measure.shouldUpdateSize()).toBe(false)
    expect(getBoundingClientRect).not.toHaveBeenCalled()
    destroy()
  })

  it('picks up a size change on window resize before the resize observer runs', async () => {
    const { element, measure, destroy } = await settledMeasure()

    element.style.width = '150px'
    windowResize()

    expect(measure.shouldUpdateSize()).toBe(true)
    expect(measure.size.current).toEqual({ width: 150, height: 100 })
    destroy()
  })

  it('does not report a change in a resize phase when the element size is unchanged', async () => {
    const { measure, destroy } = await settledMeasure()

    windowResize()

    expect(measure.shouldUpdateSize()).toBe(false)
    destroy()
  })

  it('closes the resize phase 250ms after the last window resize', async () => {
    const { element, measure, destroy } = await settledMeasure()

    windowResize()

    vi.advanceTimersByTime(resizePhaseDuration - 1)
    element.style.width = '150px'
    expect(measure.shouldUpdateSize()).toBe(true)

    vi.advanceTimersByTime(1)
    element.style.width = '200px'
    expect(measure.shouldUpdateSize()).toBe(false)
    destroy()
  })

  it('extends the resize phase on every window resize', async () => {
    const { element, measure, destroy } = await settledMeasure()

    windowResize()
    vi.advanceTimersByTime(200)
    windowResize()
    vi.advanceTimersByTime(200)

    element.style.width = '150px'
    expect(measure.shouldUpdateSize()).toBe(true)
    destroy()
  })

  it('picks up a subpixel change reported by the resize observer', async () => {
    const { element, measure, destroy } = await settledMeasure()

    element.style.width = '100.5px'
    await resizeObserved(element)

    expect(measure.size.current.width).toBe(100.5)
    expect(measure.shouldUpdateSize()).toBe(true)
    destroy()
  })

  it('stops responding to window resize when destroyed', async () => {
    const { element, measure, destroy } = await settledMeasure()

    destroy()
    element.style.width = '150px'
    windowResize()

    expect(measure.shouldUpdateSize()).toBe(false)
  })
})
