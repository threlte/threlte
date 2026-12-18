import { describe, it, expect, vi } from 'vitest'
import { flushSync } from 'svelte'
import { Group, Mesh, MeshBasicMaterial, type Object3D } from 'three'
import { render } from '@threlte/test'
import ParentTree from './__fixtures__/ParentTree.svelte'

const renderTree = () => {
  const reads = new Map<string, { parent: unknown; parentObject3D: Object3D }>()
  const onread = vi.fn((name: string, parent: unknown, parentObject3D: Object3D) => {
    reads.set(name, { parent, parentObject3D })
  })

  const props = {
    object: new Group(),
    material: new MeshBasicMaterial(),
    looseMaterial: new MeshBasicMaterial(),
    onread
  }

  const result = render(ParentTree, { props })
  flushSync()

  const rerender = async (next: Partial<typeof props>) => {
    await result.rerender(next)
    flushSync()
  }

  return { ...result, props, reads, onread, rerender }
}

describe('useParent', () => {
  it('returns the scene at the root', () => {
    const { reads, scene } = renderTree()

    expect(reads.get('root')?.parent).toBe(scene)
  })

  it('returns the object of the closest <T>', () => {
    const { reads, props } = renderTree()

    expect(reads.get('object')?.parent).toBe(props.object)
  })

  it('returns a non-Object3D parent', () => {
    const { reads, props } = renderTree()

    expect(reads.get('material')?.parent).toBe(props.material)
    expect(reads.get('loose-material')?.parent).toBe(props.looseMaterial)
  })

  it('updates when the parent <T> changes its object', async () => {
    const { reads, rerender } = renderTree()
    const nextObject = new Mesh()
    const nextMaterial = new MeshBasicMaterial()

    await rerender({ object: nextObject, material: nextMaterial })

    expect(reads.get('object')?.parent).toBe(nextObject)
    expect(reads.get('material')?.parent).toBe(nextMaterial)
  })
})

describe('useParentObject3D', () => {
  it('returns the scene at the root', () => {
    const { reads, scene } = renderTree()

    expect(reads.get('root')?.parentObject3D).toBe(scene)
  })

  it('returns the Object3D of the closest <T>', () => {
    const { reads, props } = renderTree()

    expect(reads.get('object')?.parentObject3D).toBe(props.object)
  })

  it('skips a non-Object3D parent to the closest Object3D', () => {
    const { reads, props } = renderTree()

    expect(reads.get('material')?.parentObject3D).toBe(props.object)
  })

  it('falls back to the scene when no ancestor <T> is an Object3D', () => {
    const { reads, scene } = renderTree()

    expect(reads.get('loose-material')?.parentObject3D).toBe(scene)
  })

  it('updates through a non-Object3D parent when an ancestor changes its object', async () => {
    const { reads, rerender } = renderTree()
    const nextObject = new Mesh()

    await rerender({ object: nextObject })

    expect(reads.get('object')?.parentObject3D).toBe(nextObject)
    expect(reads.get('material')?.parentObject3D).toBe(nextObject)
  })
})
