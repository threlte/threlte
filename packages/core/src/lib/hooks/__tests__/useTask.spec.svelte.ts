import { describe, it, expect, vi } from 'vitest'
import { flushSync } from 'svelte'
import { get } from 'svelte/store'
import { render } from '@threlte/test'
import Setup from './__fixtures__/Setup.svelte'
import Toggle from './__fixtures__/Toggle.svelte'
import { useTask, type ThrelteUseTask } from '../useTask.svelte.js'
import { useStage } from '../useStage.js'
import { useScheduler, type SchedulerContext } from '../../context/fragments/scheduler.svelte.js'
import type { Stage } from '../../frame-scheduling/index.js'

const renderSetup = (setup: () => void) => {
  const result = render(Setup, { setup })
  flushSync()
  result.context.frameInvalidated.current = false
  return result
}

describe('useTask', () => {
  it('runs the callback every frame with the delta in seconds', () => {
    const fn = vi.fn()
    const { advance } = renderSetup(() => {
      useTask(fn)
    })
    fn.mockClear()

    advance({ delta: 16 })
    expect(fn).toHaveBeenCalledOnce()
    expect(fn).toHaveBeenCalledWith(0.016)

    advance({ count: 2 })
    expect(fn).toHaveBeenCalledTimes(3)
  })

  it('uses a provided key', () => {
    let handle!: ThrelteUseTask
    renderSetup(() => {
      handle = useTask('my-task', () => {})
    })

    expect(handle.task.key).toBe('my-task')
    expect(handle.task.stage.getTask('my-task')).toBe(handle.task)
  })

  it('adds the task to the main stage by default', () => {
    let handle!: ThrelteUseTask
    const { context } = renderSetup(() => {
      handle = useTask(() => {})
    })

    expect(handle.task.stage).toBe(context.mainStage)
  })

  it('does not run when autoStart is false until started', () => {
    const fn = vi.fn()
    let handle!: ThrelteUseTask
    const { advance } = renderSetup(() => {
      handle = useTask(fn, { autoStart: false })
    })

    advance()
    expect(fn).not.toHaveBeenCalled()
    expect(get(handle.started)).toBe(false)

    handle.start()
    flushSync()
    advance()
    expect(fn).toHaveBeenCalledOnce()
    expect(get(handle.started)).toBe(true)
  })

  it('stops running after stop() is called', () => {
    const fn = vi.fn()
    let handle!: ThrelteUseTask
    const { advance } = renderSetup(() => {
      handle = useTask(fn)
    })
    fn.mockClear()

    handle.stop()
    flushSync()
    advance()
    expect(fn).not.toHaveBeenCalled()
    expect(get(handle.started)).toBe(false)
  })

  it('follows a reactive running option', () => {
    const fn = vi.fn()
    let running = $state(true)
    const { advance } = renderSetup(() => {
      useTask(fn, { running: () => running })
    })
    fn.mockClear()

    running = false
    flushSync()
    advance()
    expect(fn).not.toHaveBeenCalled()

    running = true
    flushSync()
    advance()
    expect(fn).toHaveBeenCalledOnce()
  })

  describe('stage', () => {
    it('adds the task to a stage passed by reference', () => {
      let stage!: Stage
      let handle!: ThrelteUseTask
      renderSetup(() => {
        stage = useStage('custom-stage')
        handle = useTask(() => {}, { stage })
      })

      expect(handle.task.stage).toBe(stage)
    })

    it('adds the task to a stage passed by key', () => {
      let stage!: Stage
      let handle!: ThrelteUseTask
      renderSetup(() => {
        stage = useStage('custom-stage')
        handle = useTask(() => {}, { stage: 'custom-stage' })
      })

      expect(handle.task.stage).toBe(stage)
    })

    it('throws when a stage key does not exist', () => {
      expect(() =>
        renderSetup(() => {
          useTask(() => {}, { stage: 'missing-stage' })
        })
      ).toThrow('No stage found with key missing-stage')
    })

    it('infers the stage from a task passed to after', () => {
      let stage!: Stage
      let handle!: ThrelteUseTask
      renderSetup(() => {
        stage = useStage('custom-stage')
        const first = useTask(() => {}, { stage })
        handle = useTask(() => {}, { after: ['some-key', first.task] })
      })

      expect(handle.task.stage).toBe(stage)
    })

    it('infers the stage from a task passed to before', () => {
      let stage!: Stage
      let handle!: ThrelteUseTask
      renderSetup(() => {
        stage = useStage('custom-stage')
        const first = useTask(() => {}, { stage })
        handle = useTask(() => {}, { before: first.task })
      })

      expect(handle.task.stage).toBe(stage)
    })

    it('stays on the main stage when after only contains keys', () => {
      let handle!: ThrelteUseTask
      const { context } = renderSetup(() => {
        useTask('first', () => {})
        handle = useTask(() => {}, { after: 'first' })
      })

      expect(handle.task.stage).toBe(context.mainStage)
    })

    it('orders tasks with after', () => {
      const calls: string[] = []
      const { advance } = renderSetup(() => {
        useTask('second', () => calls.push('second'), { after: 'first' })
        useTask('first', () => calls.push('first'))
      })
      calls.length = 0

      advance()
      expect(calls).toEqual(['first', 'second'])
    })
  })

  describe('autoInvalidate', () => {
    it('keeps rendering on-demand while the task runs', () => {
      let handle!: ThrelteUseTask
      const { context } = renderSetup(() => {
        handle = useTask(() => {})
      })

      expect(context.shouldRender()).toBe(true)

      handle.stop()
      flushSync()
      expect(context.shouldRender()).toBe(false)

      handle.start()
      flushSync()
      expect(context.shouldRender()).toBe(true)
    })

    it('does not invalidate when autoInvalidate is false', () => {
      const { context } = renderSetup(() => {
        useTask(() => {}, { autoInvalidate: false })
      })

      expect(context.shouldRender()).toBe(false)
    })

    it('does not invalidate when autoStart is false', () => {
      const { context } = renderSetup(() => {
        useTask(() => {}, { autoStart: false })
      })

      expect(context.shouldRender()).toBe(false)
    })

    it('keeps invalidating when another task sharing the same callback is stopped', () => {
      const fn = () => {}
      let firstHandle!: ThrelteUseTask
      const { context } = renderSetup(() => {
        firstHandle = useTask(fn)
        useTask(fn)
      })

      firstHandle.stop()
      flushSync()
      expect(context.shouldRender()).toBe(true)
    })
  })

  describe('unmount', () => {
    it('removes the task from its stage and stops invalidating', async () => {
      const fn = vi.fn()
      let handle!: ThrelteUseTask
      let scheduler!: SchedulerContext
      const { context, advance, rerender } = render(Toggle, {
        show: true,
        setup: () => {
          scheduler = useScheduler()
          handle = useTask('unmounted-task', fn)
        }
      })
      fn.mockClear()

      await rerender({ show: false })
      flushSync()
      context.frameInvalidated.current = false

      expect(handle.task.stage.getTask('unmounted-task')).toBeUndefined()
      expect(scheduler.autoInvalidations.size).toBe(0)
      expect(context.shouldRender()).toBe(false)

      advance()
      expect(fn).not.toHaveBeenCalled()
    })
  })
})
