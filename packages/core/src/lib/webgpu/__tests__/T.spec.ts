import { describe, it, expect, vi } from 'vitest'
import { render } from '@threlte/test'
import { MeshStandardNodeMaterial } from 'three/webgpu'
import { T, extend } from '../T.js'
import { T as CoreT } from '../../components/T/T.js'

describe('<T> (WebGPU)', () => {
  it('resolves classes from the three/webgpu namespace', () => {
    const oncreate = vi.fn()
    render(T.MeshStandardNodeMaterial, { props: { oncreate } })

    expect(oncreate).toHaveBeenCalledOnce()
    expect(oncreate.mock.calls[0]![0]).toBeInstanceOf(MeshStandardNodeMaterial)
  })

  it('throws for a class missing from the catalogue', () => {
    expect(() => T.NotAThreeClass).toThrow('No Three.js module found for NotAThreeClass')
  })

  it('extends its own catalogue without affecting the core catalogue', () => {
    class WebGPUOnly {}
    extend({ WebGPUOnly })

    const oncreate = vi.fn()
    render(T.WebGPUOnly, { props: { oncreate } })

    expect(oncreate.mock.calls[0]![0]).toBeInstanceOf(WebGPUOnly)
    expect(() => CoreT.WebGPUOnly).toThrow()
  })
})
