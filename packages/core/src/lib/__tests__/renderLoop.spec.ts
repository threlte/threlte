import { describe, it, expect, vi } from 'vitest'
import { flushSync } from 'svelte'
import { render } from '@threlte/test'
import Setup from '../hooks/__tests__/__fixtures__/Setup.svelte'
import { useTask } from '../hooks/useTask.svelte.js'

type RenderMode = 'always' | 'on-demand' | 'manual'

const renderLoop = (
  options: { renderMode?: RenderMode; autoRender?: boolean } = {},
  setup: () => void = () => {}
) => {
  const result = render(Setup, { setup }, { context: options })
  flushSync()
  result.context.frameInvalidated.current = false
  const renderSpy = vi.spyOn(result.context.renderer, 'render').mockImplementation(() => {})
  return { ...result, renderSpy }
}

describe('render loop', () => {
  describe('on-demand', () => {
    it('does not render until the frame is invalidated', () => {
      const { advance, renderSpy } = renderLoop()

      advance({ count: 3 })
      expect(renderSpy).not.toHaveBeenCalled()
    })

    it('renders once per invalidation', () => {
      const { context, advance, renderSpy } = renderLoop()

      context.invalidate()
      advance()
      expect(renderSpy).toHaveBeenCalledOnce()

      advance()
      expect(renderSpy).toHaveBeenCalledOnce()
    })

    it('renders every frame while an auto-invalidating task runs', () => {
      const { advance, renderSpy } = renderLoop({}, () => {
        useTask(() => {})
      })

      advance({ count: 3 })
      expect(renderSpy).toHaveBeenCalledTimes(3)
    })

    it('does not render every frame for a task with autoInvalidate false', () => {
      const { advance, renderSpy } = renderLoop({}, () => {
        useTask(() => {}, { autoInvalidate: false })
      })

      advance({ count: 3 })
      expect(renderSpy).not.toHaveBeenCalled()
    })
  })

  describe('always', () => {
    it('renders every frame', () => {
      const { advance, renderSpy } = renderLoop({ renderMode: 'always' })

      advance({ count: 3 })
      expect(renderSpy).toHaveBeenCalledTimes(3)
    })
  })

  describe('manual', () => {
    it('does not render for running tasks', () => {
      const { advance, renderSpy } = renderLoop({ renderMode: 'manual' }, () => {
        useTask(() => {})
      })

      advance({ count: 3 })
      expect(renderSpy).not.toHaveBeenCalled()
    })

    it('renders once after advance() is called', () => {
      const { context, advance, renderSpy } = renderLoop({ renderMode: 'manual' })

      context.advance()
      advance({ count: 2 })
      expect(renderSpy).toHaveBeenCalledOnce()
    })
  })

  describe('autoRender', () => {
    it('does not render when autoRender is false', () => {
      const { context, advance, renderSpy } = renderLoop({
        renderMode: 'always',
        autoRender: false
      })

      context.invalidate()
      advance({ count: 2 })
      expect(renderSpy).not.toHaveBeenCalled()
    })

    it('resumes rendering when autoRender is turned back on', () => {
      const { context, advance, renderSpy } = renderLoop({ autoRender: false })

      context.autoRender.set(true)
      flushSync()
      advance()
      expect(renderSpy).toHaveBeenCalledOnce()
    })
  })

  it('runs tasks before rendering', () => {
    const calls: string[] = []
    const { advance, renderSpy } = renderLoop({}, () => {
      useTask(() => calls.push('task'))
    })
    renderSpy.mockImplementation(() => {
      calls.push('render')
    })
    calls.length = 0

    advance()
    expect(calls).toEqual(['task', 'render'])
  })

  it('renders an invalidated frame and resets the invalidation in the animation loop', async () => {
    const { context, renderSpy } = renderLoop()
    const nextFrame = () => new Promise(requestAnimationFrame)

    await nextFrame()
    await nextFrame()
    await nextFrame()
    renderSpy.mockClear()

    context.invalidate()
    await nextFrame()
    await nextFrame()

    expect(renderSpy).toHaveBeenCalledOnce()
    expect(context.frameInvalidated.current).toBe(false)
  })
})
