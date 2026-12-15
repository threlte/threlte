import { render } from '@threlte/test'
import { flushSync, tick } from 'svelte'
import type { Mesh } from 'three'
import type { TransformControls } from 'three/examples/jsm/controls/TransformControls.js'
import { describe, expect, it } from 'vitest'
import ObjectProp from './__fixtures__/ObjectProp.svelte'

describe('<TransformControls>', () => {
  it('keeps the grabbed axis when dragging an object passed via the object prop', async () => {
    let mesh: Mesh | undefined
    let controls: TransformControls | undefined
    render(ObjectProp, {
      props: {
        onrefs: (m?: Mesh, c?: TransformControls) => {
          mesh = m
          controls = c
        }
      }
    })
    await tick()

    expect(mesh).toBeDefined()
    expect(controls?.object).toBe(mesh)

    // What three's pointerDown does when a handle is grabbed
    controls!.axis = 'X'
    controls!.dragging = true
    flushSync()

    expect(controls!.object).toBe(mesh)
    expect(controls!.axis).toBe('X')
  })
})
