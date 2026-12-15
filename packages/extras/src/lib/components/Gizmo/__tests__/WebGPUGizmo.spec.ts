import { mount, tick, unmount } from 'svelte'
import type { WebGPURenderer } from 'three/webgpu'
import { afterEach, describe, expect, it, vi } from 'vitest'
import WebGPUGizmo from './__fixtures__/WebGPUGizmo.svelte'

const mountScene = async (props: { gizmo: boolean; forceWebGL: boolean; alpha: boolean }) => {
  let advance: (() => void) | undefined
  let resolveFrame: ((renderer: WebGPURenderer) => void) | undefined

  const component = mount(WebGPUGizmo, {
    target: document.body,
    props: {
      ...props,
      onready: (fn) => (advance = fn),
      onframe: (renderer) => resolveFrame?.(renderer)
    }
  })

  await expect.poll(() => advance).toBeDefined()

  const frame = () =>
    new Promise<WebGPURenderer>((resolve) => {
      resolveFrame = resolve
      advance!()
    })

  return { component, frame }
}

describe('<Gizmo> (WebGPU)', () => {
  let component: ReturnType<typeof mount> | undefined

  afterEach(async () => {
    if (component) unmount(component)
    component = undefined
    await tick()
  })

  const renderers = [
    { name: 'WebGPU backend, overlay', forceWebGL: false, alpha: true },
    { name: 'WebGPU backend, corner', forceWebGL: false, alpha: false },
    { name: 'WebGL2 backend, corner', forceWebGL: true, alpha: true }
  ]

  for (const { name, forceWebGL, alpha } of renderers) {
    for (const gizmo of [true, false]) {
      it(`builds no materials in steady-state frames ${gizmo ? 'with' : 'without'} a gizmo (${name})`, async () => {
        const scene = await mountScene({ gizmo, forceWebGL, alpha })
        component = scene.component

        let renderer = await scene.frame()
        for (let index = 0; index < 4; index++) renderer = await scene.frame()

        const backend = renderer.backend as unknown as { createNodeBuilder: () => unknown }
        const createNodeBuilder = vi.spyOn(backend, 'createNodeBuilder')

        for (let index = 0; index < 10; index++) await scene.frame()

        expect(createNodeBuilder).not.toHaveBeenCalled()
      })
    }
  }
})
