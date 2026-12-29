import { Points, Mesh, BufferGeometry, BatchedMesh } from 'three'
import {
  acceleratedRaycast,
  BVHHelper,
  computeBatchedBoundsTree,
  computeBoundsTree,
  disposeBatchedBoundsTree,
  disposeBoundsTree,
  GeometryBVH,
  PointsBVH
} from 'three-mesh-bvh'
import type { BVHOptions } from './types.js'

const objectToHelper = new WeakMap<Points | Mesh, BVHHelper>()

const createGeometryBVH = (
  geometry: BufferGeometry,
  opts: BVHOptions,
  type?: typeof GeometryBVH
) => {
  geometry.computeBoundsTree = computeBoundsTree
  geometry.disposeBoundsTree = disposeBoundsTree
  geometry.computeBoundsTree({ ...opts, type })

  return () => {
    geometry.disposeBoundsTree()
  }
}

export const createMeshBVH = (mesh: Mesh, opts: BVHOptions) => {
  const cleanup = createGeometryBVH(mesh.geometry, opts)
  mesh.raycast = acceleratedRaycast

  if (opts.helper) {
    const helper = new BVHHelper(mesh)
    mesh.add(helper)
    objectToHelper.set(mesh, helper)
  }

  return () => {
    cleanup()
    mesh.geometry.disposeBoundsTree()
    mesh.raycast = Mesh.prototype.raycast

    if (opts.helper) {
      const helper = objectToHelper.get(mesh)
      helper?.removeFromParent()
      objectToHelper.delete(mesh)
    }
  }
}

export const createBatchedMeshBVH = (mesh: BatchedMesh, opts: BVHOptions) => {
  mesh.computeBoundsTree = computeBatchedBoundsTree
  mesh.disposeBoundsTree = disposeBatchedBoundsTree

  mesh.addGeometry = (...args) => {
    const result = BatchedMesh.prototype.addGeometry.call(mesh, ...args)
    mesh.computeBoundsTree(result, opts)
    return result
  }

  if (opts.helper) {
    const helper = new BVHHelper(mesh)
    mesh.add(helper)
    objectToHelper.set(mesh, helper)
  }

  return () => {
    if (mesh.boundsTrees) {
      mesh.disposeBoundsTree()
    }

    mesh.addGeometry = BatchedMesh.prototype.addGeometry
    mesh.raycast = BatchedMesh.prototype.raycast

    if (opts.helper) {
      const helper = objectToHelper.get(mesh)
      helper?.removeFromParent()
      objectToHelper.delete(mesh)
    }
  }
}

export const createPointsBVH = (points: Points, opts: BVHOptions) => {
  const cleanup = createGeometryBVH(points.geometry, opts, PointsBVH)
  points.raycast = acceleratedRaycast

  if (opts.helper) {
    const helper = new BVHHelper(points)
    points.add(helper)
    objectToHelper.set(points, helper)
  }

  return () => {
    cleanup()
    points.raycast = Points.prototype.raycast

    if (opts.helper) {
      const helper = objectToHelper.get(points)
      helper?.removeFromParent()
      objectToHelper.delete(points)
    }
  }
}
