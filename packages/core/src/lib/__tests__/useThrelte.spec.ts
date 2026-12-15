import {
  LinearSRGBColorSpace,
  LinearToneMapping,
  PerspectiveCamera,
  Scene,
  VSMShadowMap
} from 'three'
import { describe, it, expect } from 'vitest'
import { tick } from 'svelte'
import { render } from '@threlte/test'
import { T } from '../components/T/T.js'

describe('useThrelte', () => {
  it('updates renderer colorSpace when set via context', async () => {
    const { context } = render(T.Group)
    context.colorSpace.set(LinearSRGBColorSpace)
    await tick()
    expect(context.renderer.outputColorSpace).toBe(LinearSRGBColorSpace)
  })

  it('updates renderer toneMapping when set via context', async () => {
    const { context } = render(T.Group)
    context.toneMapping.set(LinearToneMapping)
    await tick()
    expect(context.renderer.toneMapping).toBe(LinearToneMapping)
  })

  it('updates renderer shadows when set via context', async () => {
    const { context } = render(T.Group)
    context.shadows.set(VSMShadowMap)
    await tick()
    expect(context.renderer.shadowMap.type).toBe(VSMShadowMap)
  })

  it('disables shadows when set to false via context', async () => {
    const { context } = render(T.Group)
    context.shadows.set(false)
    await tick()
    expect(context.renderer.shadowMap.enabled).toBe(false)
  })

  it('updates renderer dpr when set via context', async () => {
    const { context } = render(T.Group)
    context.dpr.set(1)
    await tick()
    expect(context.renderer.getPixelRatio()).toBe(1)
  })

  it('allows setting a custom camera', () => {
    const { context } = render(T.Group)
    const camera = new PerspectiveCamera()
    context.camera.set(camera)
    expect(context.camera.current).toBe(camera)
  })

  it('allows setting a custom scene', async () => {
    const { context } = render(T.Group)
    const scene = new Scene()
    context.scene.set(scene)
    await tick()
    expect(context.scene.current).toBe(scene)
    expect(scene.getObjectByProperty('type', 'Group')).toBeDefined()
  })

  it('invalidates the frame when the scene changes', async () => {
    // Nothing is attached to the scene, so only the scene change itself can invalidate
    const { context, advance } = render(T.Group, { props: { attach: false } })
    // Let the initial size measurement settle, then consume its frame
    await tick()
    advance()
    expect(context.shouldRender()).toBe(false)

    context.scene.set(new Scene())
    await tick()
    expect(context.shouldRender()).toBe(true)
  })

  it('allows switching renderMode', () => {
    const { context } = render(T.Group)
    expect(context.renderMode.current).toBe('on-demand')

    context.renderMode.set('always')
    expect(context.renderMode.current).toBe('always')

    context.renderMode.set('manual')
    expect(context.renderMode.current).toBe('manual')
  })

  it('allows toggling autoRender', () => {
    const { context } = render(T.Group)
    expect(context.autoRender.current).toBe(true)

    context.autoRender.set(false)
    expect(context.autoRender.current).toBe(false)
  })

  it('invalidates the frame for on-demand rendering', () => {
    const { context } = render(T.Group)
    expect(context.shouldRender()).toBe(false)

    context.invalidate()
    expect(context.shouldRender()).toBe(true)
  })

  it('shouldRender reflects the current renderMode', () => {
    const { context } = render(T.Group)

    // on-demand: shouldRender is false until the frame is invalidated
    expect(context.renderMode.current).toBe('on-demand')
    expect(context.shouldRender()).toBe(false)

    // always: shouldRender is always true
    context.renderMode.set('always')
    expect(context.shouldRender()).toBe(true)
  })
})
