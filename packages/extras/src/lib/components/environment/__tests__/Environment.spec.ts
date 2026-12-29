import { render } from '@threlte/test'
import { tick } from 'svelte'
import { CubeTexture, CubeTextureLoader, Texture, TextureLoader } from 'three'
import { describe, expect, it, vi } from 'vitest'
import CubeEnvironment from '../CubeEnvironment/CubeEnvironment.svelte'
import Environment from '../Environment/Environment.svelte'

/** Replaces `loadAsync` so the test decides the order in which files finish loading. */
const controlLoads = <T>(prototype: { loadAsync: (url: never) => Promise<unknown> }) => {
  const loads = new Map<string, PromiseWithResolvers<T>>()

  vi.spyOn(prototype, 'loadAsync').mockImplementation((url: string | string[]) => {
    const load = Promise.withResolvers<T>()
    loads.set(String(url), load)
    return load.promise
  })

  return async (url: string | string[], texture: T) => {
    const load = loads.get(String(url))!
    load.resolve(texture)
    await load.promise
    await tick()
  }
}

describe('<Environment>', () => {
  it('keeps the newest url when an older one finishes loading last', async () => {
    const finish = controlLoads<Texture>(TextureLoader.prototype)
    const older = new Texture()
    const newer = new Texture()
    const dispose = vi.spyOn(older, 'dispose')

    const { scene, rerender } = render(Environment, { props: { url: 'older.jpg' } })
    await rerender({ url: 'newer.jpg' })

    await finish('newer.jpg', newer)
    expect(scene.environment).toBe(newer)

    await finish('older.jpg', older)
    expect(scene.environment).toBe(newer)
    expect(dispose).toHaveBeenCalled()
  })
})

describe('<CubeEnvironment>', () => {
  type Urls = [string, string, string, string, string, string]
  const faces = (name: string) =>
    ['px', 'nx', 'py', 'ny', 'pz', 'nz'].map((face) => `${name}-${face}.jpg`) as Urls

  it('keeps the newest urls when older ones finish loading last', async () => {
    const finish = controlLoads<CubeTexture>(CubeTextureLoader.prototype)
    const older = new CubeTexture()
    const newer = new CubeTexture()
    const dispose = vi.spyOn(older, 'dispose')

    const { scene, rerender } = render(CubeEnvironment, { props: { urls: faces('older') } })
    await rerender({ urls: faces('newer') })

    await finish(faces('newer'), newer)
    expect(scene.environment).toBe(newer)

    await finish(faces('older'), older)
    expect(scene.environment).toBe(newer)
    expect(dispose).toHaveBeenCalled()
  })
})
