import { describe, it, expect, vi } from 'vitest'
import { mount, unmount, tick } from 'svelte'
import { LinearToneMapping } from 'three'
import { WebGPURenderer } from 'three/webgpu'
import CanvasContext from './__fixtures__/CanvasContext.svelte'
import type { ThrelteContext } from '../../context/compounds/useThrelte.js'

const createGatedRenderer = () => {
  let instance: WebGPURenderer | undefined
  let openGate!: () => void
  const gate = new Promise<void>((resolve) => {
    openGate = resolve
  })

  const createRenderer = vi.fn((canvas: HTMLCanvasElement) => {
    instance = new WebGPURenderer({ canvas, forceWebGL: true })
    const init = instance.init.bind(instance)
    vi.spyOn(instance, 'init').mockImplementation(() => gate.then(init))
    vi.spyOn(instance, 'dispose')
    return instance
  })

  return {
    createRenderer,
    openGate,
    get instance() {
      if (!instance) throw new Error('renderer was not created')
      return instance
    }
  }
}

const renderCanvas = (props: Record<string, unknown> = {}) => {
  const target = document.createElement('div')
  target.style.cssText = 'width: 200px; height: 200px;'
  document.body.append(target)

  const oncontext = vi.fn<(ctx: ThrelteContext<WebGPURenderer>) => void>()
  const component = mount(CanvasContext, { target, props: { oncontext, ...props } })

  return {
    oncontext,
    unmount: () => {
      unmount(component)
      target.remove()
    }
  }
}

describe('<Canvas> (WebGPU)', () => {
  it('does not create the context until the renderer is initialized', async () => {
    const gated = createGatedRenderer()
    const { oncontext } = renderCanvas({ createRenderer: gated.createRenderer })
    await tick()

    expect(gated.createRenderer).toHaveBeenCalledOnce()
    expect(gated.instance.init).toHaveBeenCalledOnce()
    expect(oncontext).not.toHaveBeenCalled()

    gated.openGate()
    await vi.waitFor(() => expect(oncontext).toHaveBeenCalled())

    expect(oncontext.mock.calls[0]![0].renderer).toBe(gated.instance)
  })

  it('creates a WebGPURenderer by default', async () => {
    const { oncontext } = renderCanvas()

    await vi.waitFor(() => expect(oncontext).toHaveBeenCalled())
    expect(oncontext.mock.calls[0]![0].renderer).toBeInstanceOf(WebGPURenderer)
  })

  it('passes canvas props to the context', async () => {
    const gated = createGatedRenderer()
    const { oncontext } = renderCanvas({
      createRenderer: gated.createRenderer,
      toneMapping: LinearToneMapping
    })

    gated.openGate()
    await vi.waitFor(() => expect(oncontext).toHaveBeenCalled())
    expect(gated.instance.toneMapping).toBe(LinearToneMapping)
  })

  it('disposes a renderer that finishes initializing after unmount', async () => {
    const gated = createGatedRenderer()
    const { oncontext, unmount } = renderCanvas({ createRenderer: gated.createRenderer })
    await tick()

    unmount()
    gated.openGate()

    await vi.waitFor(() => expect(gated.instance.dispose).toHaveBeenCalledOnce())
    expect(oncontext).not.toHaveBeenCalled()
  })

  it('stops the animation loop and disposes the renderer on unmount', async () => {
    const gated = createGatedRenderer()
    const { oncontext, unmount } = renderCanvas({ createRenderer: gated.createRenderer })

    gated.openGate()
    await vi.waitFor(() => expect(oncontext).toHaveBeenCalled())
    const setAnimationLoop = vi.spyOn(gated.instance, 'setAnimationLoop')

    unmount()

    expect(setAnimationLoop).toHaveBeenCalledWith(null)
    expect(gated.instance.dispose).toHaveBeenCalledOnce()
  })
})
