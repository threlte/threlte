import type { Props } from '@threlte/core/webgpu'
import type { MeshStandardNodeMaterial } from 'three/webgpu'

export type DissolveMaterialProps = Props<MeshStandardNodeMaterial> & {
  progress: number
  scale: number
}
