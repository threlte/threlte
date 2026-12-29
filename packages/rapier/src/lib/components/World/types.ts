import type { Key, Stage } from '@threlte/core'
import type { Snippet } from 'svelte'
import type { Vector3Tuple } from 'three'

export type WorldProps = {
  framerate?: number | 'varying'
  autoStart?: boolean
  gravity?: Vector3Tuple
  simulationStageOptions?: {
    before?: (Key | Stage) | (Key | Stage)[]
    after?: (Key | Stage) | (Key | Stage)[]
  }
  synchronizationStageOptions?: {
    before?: (Key | Stage) | (Key | Stage)[]
    after?: (Key | Stage) | (Key | Stage)[]
  }
  children?: Snippet
  fallback?: Snippet<[error: any]>
}
