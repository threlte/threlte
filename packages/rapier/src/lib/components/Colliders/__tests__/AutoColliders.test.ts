import type { Collider } from '@dimforge/rapier3d-compat'
import { render } from '@threlte/test'
import { describe, expect, it, vi } from 'vitest'
import OffCenterMesh from './OffCenterMesh.svelte'

describe('<AutoColliders> around an off-center, scaled and rotated mesh', () => {
  it.each(['cuboid', 'ball', 'capsule'] as const)('centers a %s on the mesh', async (shape) => {
    const oncreate = vi.fn<(colliders: Collider[]) => void>()

    render(OffCenterMesh, { props: { shape, oncreate } })
    await vi.waitFor(() => expect(oncreate).toHaveBeenCalled())

    // the geometry center (0, 0.5, 0), scaled by 4 and turned 90 degrees around z
    const { x, y, z } = oncreate.mock.lastCall![0][0]!.translation()
    expect(x).toBeCloseTo(-2)
    expect(y).toBeCloseTo(0)
    expect(z).toBeCloseTo(0)
  })
})
