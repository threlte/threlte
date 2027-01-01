import { describe, it, expect } from 'vitest'
import { render } from '@threlte/test'
import { tick } from 'svelte'
import { setupDom, pointer, nextFrame } from './helpers.js'
import Scene from './__fixtures__/Scene.svelte'

describe('hover event ordering', () => {
  it('fires out and leave on the old object before over and enter on the new one', async () => {
    const calls: string[] = []

    const { context } = render(Scene, {
      props: {
        onpointeroverA: () => calls.push('over-A'),
        onpointeroutA: () => calls.push('out-A'),
        onpointerenterA: () => calls.push('enter-A'),
        onpointerleaveA: () => calls.push('leave-A'),
        onpointeroverB: () => calls.push('over-B'),
        onpointeroutB: () => calls.push('out-B'),
        onpointerenterB: () => calls.push('enter-B'),
        onpointerleaveB: () => calls.push('leave-B')
      }
    })

    await setupDom(context)
    const target = context.dom

    pointer(target, 'pointermove', 100, 100)
    await tick()
    expect(calls).toEqual(['over-A', 'enter-A'])
    calls.length = 0

    pointer(target, 'pointermove', 165, 100)
    await nextFrame()
    await tick()
    expect(calls).toEqual(['out-A', 'leave-A', 'over-B', 'enter-B'])
    calls.length = 0

    pointer(target, 'pointermove', 100, 100)
    await nextFrame()
    await tick()
    expect(calls).toEqual(['out-B', 'leave-B', 'over-A', 'enter-A'])
  })
})
