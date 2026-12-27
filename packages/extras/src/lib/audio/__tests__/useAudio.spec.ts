import { cleanup, render } from '@threlte/test'
import { tick } from 'svelte'
import { AudioLoader, type Audio } from 'three'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import AudioSource from './__fixtures__/AudioSource.svelte'

const createBuffer = () => new AudioBuffer({ length: 1, sampleRate: 44_100 })

/** Lets each test decide when, and in which order, the sources finish loading. */
const mockAudioLoader = () => {
  const pending = new Map<string, PromiseWithResolvers<AudioBuffer>>()

  vi.spyOn(AudioLoader.prototype, 'loadAsync').mockImplementation((url) => {
    const request = Promise.withResolvers<AudioBuffer>()
    pending.set(url, request)
    return request.promise
  })

  const settle = () => new Promise((resolve) => setTimeout(resolve))

  return {
    async resolve(url: string) {
      const buffer = createBuffer()
      pending.get(url)!.resolve(buffer)
      await settle()
      return buffer
    },
    async reject(url: string) {
      pending.get(url)!.reject(new Error(`Could not load ${url}`))
      await settle()
    }
  }
}

describe.each(['Audio', 'PositionalAudio'] as const)('<%s> src', (type) => {
  let audio: Audio<AudioNode> | undefined
  let loader: ReturnType<typeof mockAudioLoader>

  const onload = vi.fn()
  const onerror = vi.fn()

  const setup = async () => {
    const result = render(AudioSource, {
      props: {
        type,
        src: 'a.mp3',
        onload,
        onerror,
        onref: (ref?: Audio<AudioNode>) => {
          audio = ref
        }
      }
    })
    await tick()
    return result
  }

  beforeEach(() => {
    audio = undefined
    loader = mockAudioLoader()
  })

  afterEach(cleanup)

  it('uses the loaded buffer', async () => {
    await setup()
    const a = await loader.resolve('a.mp3')

    expect(audio?.buffer).toBe(a)
    expect(onload).toHaveBeenCalledExactlyOnceWith(a)
  })

  it('keeps the current source when a previous source finishes loading later', async () => {
    const { rerender } = await setup()
    await rerender({ src: 'b.mp3' })

    const b = await loader.resolve('b.mp3')
    await loader.resolve('a.mp3')

    expect(audio?.buffer).toBe(b)
    expect(onload).toHaveBeenCalledExactlyOnceWith(b)
  })

  it('does not use a previous source while the current source is loading', async () => {
    const { rerender } = await setup()
    await rerender({ src: 'b.mp3' })

    await loader.resolve('a.mp3')

    expect(audio?.buffer).toBeNull()
    expect(onload).not.toHaveBeenCalled()
  })

  it('does not report an error from a previous source', async () => {
    const { rerender } = await setup()
    await rerender({ src: 'b.mp3' })

    await loader.reject('a.mp3')
    expect(onerror).not.toHaveBeenCalled()

    await loader.reject('b.mp3')
    expect(onerror).toHaveBeenCalledOnce()
  })

  it('does not call onload after unmounting', async () => {
    const { unmount } = await setup()
    unmount()

    await loader.resolve('a.mp3')

    expect(onload).not.toHaveBeenCalled()
  })
})
