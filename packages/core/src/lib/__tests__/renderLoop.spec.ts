import { describe, it, expect } from 'vitest'
import { flushSync } from 'svelte'
import type { WebGLRenderer } from 'three'
import { render } from '@threlte/test'
import Setup from '../hooks/__tests__/__fixtures__/Setup.svelte'
import { useTask } from '../hooks/useTask.svelte.js'
import { useThrelte } from '../context/compounds/useThrelte.js'

type RenderMode = 'always' | 'on-demand' | 'manual'

const renderLoop = (
  options: { renderMode?: RenderMode; autoRender?: boolean } = {},
  setup: () => void = () => {}
) => {
  const result = render(Setup, { setup }, { context: options })
  flushSync()
  result.context.frameInvalidated.current = false

  const renderer = result.context.renderer as WebGLRenderer
  const start = renderer.info.render.frame
  const renderCount = () => renderer.info.render.frame - start

  return { ...result, renderCount }
}

const nextFrame = () => new Promise(requestAnimationFrame)

/**
 * Resolves after the ResizeObserver callbacks for the element have run. A
 * ResizeObserver created after the canvas's is notified after it in the same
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
 * Waits frame by frame until a frame satisfies the condition. `beforeFrame`
 * runs before each frame and returns the check to run after it.
 */
const framesUntil = async (beforeFrame: () => () => boolean, maxFrames = 60) => {
  for (let frame = 0; frame < maxFrames; frame += 1) {
    const afterFrame = beforeFrame()
    await nextFrame()
    if (afterFrame()) return
  }
  throw new Error(`Condition not met within ${maxFrames} frames`)
}

describe('render loop', () => {
  describe('on-demand', () => {
    it('does not render until the frame is invalidated', () => {
      const { advance, renderCount } = renderLoop()

      advance({ count: 3 })
      expect(renderCount()).toBe(0)
    })

    it('does not render again after mount when nothing changes', async () => {
      const { context, renderCount } = renderLoop()

      await resizeObserved(context.dom)
      await nextFrame()
      await nextFrame()
      await nextFrame()

      expect(renderCount()).toBe(0)
    })

    it('renders once per invalidation', () => {
      const { context, advance, renderCount } = renderLoop()

      context.invalidate()
      advance()
      expect(renderCount()).toBe(1)

      advance()
      expect(renderCount()).toBe(1)
    })

    it('renders every frame while an auto-invalidating task runs', () => {
      const { advance, renderCount } = renderLoop({}, () => {
        useTask(() => {})
      })

      advance({ count: 3 })
      expect(renderCount()).toBe(3)
    })

    it('does not render every frame for a task with autoInvalidate false', () => {
      const { advance, renderCount } = renderLoop({}, () => {
        useTask(() => {}, { autoInvalidate: false })
      })

      advance({ count: 3 })
      expect(renderCount()).toBe(0)
    })
  })

  describe('always', () => {
    it('renders every frame', () => {
      const { advance, renderCount } = renderLoop({ renderMode: 'always' })

      advance({ count: 3 })
      expect(renderCount()).toBe(3)
    })
  })

  describe('manual', () => {
    it('does not render for running tasks', () => {
      const { advance, renderCount } = renderLoop({ renderMode: 'manual' }, () => {
        useTask(() => {})
      })

      advance({ count: 3 })
      expect(renderCount()).toBe(0)
    })

    it('renders once after advance() is called', () => {
      const { context, advance, renderCount } = renderLoop({ renderMode: 'manual' })

      context.advance()
      advance({ count: 2 })
      expect(renderCount()).toBe(1)
    })
  })

  describe('autoRender', () => {
    it('does not render when autoRender is false', () => {
      const { context, advance, renderCount } = renderLoop({
        renderMode: 'always',
        autoRender: false
      })

      context.invalidate()
      advance({ count: 2 })
      expect(renderCount()).toBe(0)
    })

    it('resumes rendering when autoRender is turned back on', () => {
      const { context, advance, renderCount } = renderLoop({ autoRender: false })

      context.autoRender.set(true)
      flushSync()
      advance()
      expect(renderCount()).toBe(1)
    })
  })

  it('runs tasks before rendering', () => {
    const framesSeenByTask: number[] = []
    const { context, advance } = renderLoop({}, () => {
      const { renderer } = useThrelte<WebGLRenderer>()
      useTask(() => framesSeenByTask.push(renderer.info.render.frame))
    })
    const renderer = context.renderer as WebGLRenderer
    framesSeenByTask.length = 0
    const frameBefore = renderer.info.render.frame

    advance()

    expect(renderer.info.render.frame).toBe(frameBefore + 1)
    expect(framesSeenByTask).toEqual([frameBefore])
  })

  it('renders an invalidated frame and resets the invalidation in the animation loop', async () => {
    const { context, renderCount } = renderLoop()

    await resizeObserved(context.dom)
    await framesUntil(() => {
      const before = renderCount()
      return () => renderCount() === before && !context.frameInvalidated.current
    })
    const idle = renderCount()

    context.invalidate()
    await framesUntil(() => () => renderCount() > idle)
    await nextFrame()

    expect(renderCount()).toBe(idle + 1)
    expect(context.frameInvalidated.current).toBe(false)
  })
})
