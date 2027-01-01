import { PerspectiveCamera, Vector2, type WebGLRenderer } from 'three'
import { describe, it, expect, vi } from 'vitest'
import { mount, tick } from 'svelte'
import CanvasContext from './__fixtures__/CanvasContext.svelte'
import type { ThrelteContext } from '../context/compounds/useThrelte.js'
import type { Renderer } from '../context/fragments/renderer.svelte.js'

const renderCanvas = async (width: number, height: number) => {
  let ctx!: ThrelteContext<Renderer>
  const target = document.createElement('div')
  target.style.cssText = `width: ${width}px; height: ${height}px;`
  document.body.append(target)
  mount(CanvasContext, {
    target,
    props: {
      oncontext: (c: ThrelteContext<Renderer>) => {
        ctx = c
      }
    }
  })
  await tick()
  return { ctx, target }
}

const nextFrame = () => new Promise(requestAnimationFrame)

const frames = async (count: number) => {
  for (let index = 0; index < count; index += 1) await nextFrame()
}

const rendererSize = (ctx: ThrelteContext<Renderer>) => {
  const size = ctx.renderer.getSize(new Vector2())
  return { width: size.x, height: size.y }
}

const renderedFrames = (ctx: ThrelteContext<Renderer>) =>
  (ctx.renderer as WebGLRenderer).info.render.frame

describe('resize', () => {
  it('updates renderer size when the dom element resizes', async () => {
    const { ctx, target } = await renderCanvas(200, 200)

    target.style.width = '400px'
    target.style.height = '300px'

    ctx.scheduler.run(16)

    const size = ctx.renderer.getSize(new Vector2())
    expect(size.x).toBe(400)
    expect(size.y).toBe(300)
  })

  it('updates camera aspect ratio on resize', async () => {
    const { ctx, target } = await renderCanvas(200, 200)
    const camera = ctx.camera.current as PerspectiveCamera

    target.style.width = '800px'
    target.style.height = '400px'

    ctx.scheduler.run(16)

    expect(camera.aspect).toBe(2)
  })

  it('does not resize or auto-render while the dom element has empty dimensions', async () => {
    const { ctx, target } = await renderCanvas(0, 0)
    const initialSize = rendererSize(ctx)

    ctx.invalidate()
    await frames(3)

    expect(renderedFrames(ctx)).toBe(0)
    expect(rendererSize(ctx)).toEqual(initialSize)

    target.style.width = '400px'
    target.style.height = '300px'

    await vi.waitFor(() => {
      expect(rendererSize(ctx)).toEqual({ width: 400, height: 300 })
      expect(renderedFrames(ctx)).toBeGreaterThan(0)
    })
  })

  it('does not resize or auto-render when the dom element becomes empty', async () => {
    const { ctx, target } = await renderCanvas(400, 300)

    await vi.waitFor(() => {
      expect(rendererSize(ctx)).toEqual({ width: 400, height: 300 })
      expect(renderedFrames(ctx)).toBeGreaterThan(0)
    })

    target.style.width = '0px'
    target.style.height = '0px'
    await frames(3)
    const framesWhileEmpty = renderedFrames(ctx)

    ctx.invalidate()
    await frames(3)

    expect(renderedFrames(ctx)).toBe(framesWhileEmpty)
    expect(rendererSize(ctx)).toEqual({ width: 400, height: 300 })
  })
})
