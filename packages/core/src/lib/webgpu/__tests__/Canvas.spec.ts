import { describe, it, expect, vi } from 'vitest'
import { flushSync, mount, unmount } from 'svelte'
import { LinearToneMapping } from 'three'
import { WebGPURenderer } from 'three/webgpu'
import CanvasContext from './__fixtures__/CanvasContext.svelte'
import type { ThrelteContext } from '../../context/compounds/useThrelte.js'

const createRenderer = () => {
  const created: WebGPURenderer[] = []

  return {
    created,
    createRenderer: (canvas: HTMLCanvasElement) => {
      const renderer = new WebGPURenderer({ canvas, forceWebGL: true })
      created.push(renderer)
      return renderer
    }
  }
}

const renderCanvas = (props: Record<string, unknown> = {}) => {
  const target = document.createElement('div')
  target.style.cssText = 'width: 200px; height: 200px;'
  document.body.append(target)

  const contexts: { ctx: ThrelteContext<WebGPURenderer>; initialized: boolean }[] = []
  const component = mount(CanvasContext, {
    target,
    props: {
      oncontext: (ctx: ThrelteContext<WebGPURenderer>) => {
        contexts.push({ ctx, initialized: ctx.renderer.initialized })
      },
      ...props
    }
  })

  return {
    contexts,
    unmount: () => {
      unmount(component)
      target.remove()
    }
  }
}

describe('<Canvas> (WebGPU)', () => {
  it('creates the context with an initialized renderer from createRenderer', async () => {
    const renderers = createRenderer()
    const { contexts } = renderCanvas({ createRenderer: renderers.createRenderer })

    await vi.waitFor(() => expect(contexts).toHaveLength(1))

    expect(renderers.created).toHaveLength(1)
    expect(contexts[0]!.ctx.renderer).toBe(renderers.created[0])
    expect(contexts[0]!.initialized).toBe(true)
  })

  it('creates an initialized WebGPURenderer by default', async () => {
    const { contexts } = renderCanvas()

    await vi.waitFor(() => expect(contexts).toHaveLength(1))

    expect(contexts[0]!.ctx.renderer).toBeInstanceOf(WebGPURenderer)
    expect(contexts[0]!.initialized).toBe(true)
  })

  it('passes canvas props to the context', async () => {
    const renderers = createRenderer()
    const { contexts } = renderCanvas({
      createRenderer: renderers.createRenderer,
      toneMapping: LinearToneMapping
    })

    await vi.waitFor(() => expect(contexts).toHaveLength(1))

    expect(renderers.created[0]!.toneMapping).toBe(LinearToneMapping)
  })

  it('disposes a renderer that finishes initializing after unmount', async () => {
    const renderers = createRenderer()
    const { contexts, unmount } = renderCanvas({ createRenderer: renderers.createRenderer })
    flushSync()
    const renderer = renderers.created[0]!
    const dispose = vi.spyOn(renderer, 'dispose')

    expect(renderer.initialized).toBe(false)
    unmount()

    await vi.waitFor(() => expect(renderer.initialized).toBe(true))
    await vi.waitFor(() => expect(dispose).toHaveBeenCalledOnce())
    expect(contexts).toHaveLength(0)
  })

  it('stops the animation loop and disposes the renderer on unmount', async () => {
    const renderers = createRenderer()
    const { contexts, unmount } = renderCanvas({ createRenderer: renderers.createRenderer })
    await vi.waitFor(() => expect(contexts).toHaveLength(1))
    const renderer = renderers.created[0]!
    const setAnimationLoop = vi.spyOn(renderer, 'setAnimationLoop')
    const dispose = vi.spyOn(renderer, 'dispose')

    unmount()

    expect(setAnimationLoop).toHaveBeenLastCalledWith(null)
    expect(dispose).toHaveBeenCalledOnce()
  })
})
