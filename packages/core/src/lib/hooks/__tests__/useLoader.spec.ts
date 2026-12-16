import { describe, it, expect } from 'vitest'
import { get } from 'svelte/store'
import { FileLoader, LoadingManager } from 'three'
import { render } from '@threlte/test'
import Setup from './__fixtures__/Setup.svelte'
import { useLoader } from '../useLoader.js'

const aUrl = new URL('./__fixtures__/a.json', import.meta.url).href
const bUrl = new URL('./__fixtures__/b.json', import.meta.url).href
const missingUrl = new URL('./__fixtures__/missing.json', import.meta.url).href

const json = {
  extend: (loader: FileLoader<unknown>) => {
    loader.setResponseType('json')
  }
}

const inCanvas = <T>(create: () => T): T => {
  let result!: T
  render(Setup, {
    setup: () => {
      result = create()
    }
  })
  return result
}

describe('useLoader', () => {
  it('loads a single url', async () => {
    const { load } = inCanvas(() => useLoader(FileLoader, json))

    const store = load(aUrl)
    await expect(store).resolves.toEqual({ name: 'a' })
    expect(get(store)).toEqual({ name: 'a' })
  })

  it('loads an array of urls in order', async () => {
    const { load } = inCanvas(() => useLoader(FileLoader, json))

    await expect(load([aUrl, bUrl])).resolves.toEqual([{ name: 'a' }, { name: 'b' }])
  })

  it('loads a record of urls by key', async () => {
    const { load } = inCanvas(() => useLoader(FileLoader, json))

    await expect(load({ first: aUrl, second: bUrl })).resolves.toEqual({
      first: { name: 'a' },
      second: { name: 'b' }
    })
  })

  it('applies a transform to the result', async () => {
    const { load } = inCanvas(() => useLoader(FileLoader, json))

    await expect(
      load(aUrl, { transform: (result) => (result as { name: string }).name })
    ).resolves.toBe('a')
  })

  it('reports progress', async () => {
    const { load } = inCanvas(() => useLoader(FileLoader, json))
    const events: ProgressEvent[] = []

    await load(aUrl, { onProgress: (event) => events.push(event) })

    expect(events.length).toBeGreaterThan(0)
    expect(events.at(-1)?.loaded).toBeGreaterThan(0)
  })

  it('rejects and sets the error store when a load fails', async () => {
    const { load } = inCanvas(() => useLoader(FileLoader, json))

    const store = load(missingUrl)
    const error = await store.catch((reason: unknown) => reason)

    expect(error).toBeInstanceOf(Error)
    expect(get(store.error)).toBe(error)
  })

  it('passes constructor args and calls extend', () => {
    const manager = new LoadingManager()
    let extended: FileLoader<unknown> | undefined

    const { loader } = inCanvas(() =>
      useLoader(FileLoader, {
        args: [manager],
        extend: (loader) => {
          extended = loader
        }
      })
    )

    expect(loader.manager).toBe(manager)
    expect(extended).toBe(loader)
  })

  it('supports loaders with only a callback-based load method', async () => {
    class CallbackLoader {
      load(
        url: string,
        onLoad: (data: string) => void,
        onProgress?: (event: ProgressEvent) => void
      ) {
        onProgress?.(new ProgressEvent('progress', { loaded: 1, total: 1 }))
        onLoad(`loaded:${url}`)
      }
    }

    const { load } = inCanvas(() => useLoader(CallbackLoader))
    const events: ProgressEvent[] = []

    await expect(load('a', { onProgress: (event) => events.push(event) })).resolves.toBe('loaded:a')
    expect(events).toHaveLength(1)
  })

  it('rejects when a callback-based loader errors', async () => {
    const failure = new Error('failed')

    class CallbackLoader {
      load(
        _url: string,
        _onLoad: (data: string) => void,
        _onProgress?: (event: ProgressEvent) => void,
        onError?: (event: unknown) => void
      ) {
        onError?.(failure)
      }
    }

    const { load } = inCanvas(() => useLoader(CallbackLoader))

    await expect(load('a')).rejects.toBe(failure)
  })

  describe('cache', () => {
    it('returns the same result for the same loader and url', async () => {
      const [first, second] = inCanvas(() => [
        useLoader(FileLoader, json),
        useLoader(FileLoader, json)
      ])

      const firstResult = await first.load(aUrl)
      const secondResult = await second.load(aUrl)

      expect(secondResult).toBe(firstResult)
    })

    it('shares cached urls between single, array and record inputs', async () => {
      const { load } = inCanvas(() => useLoader(FileLoader, json))

      const single = await load(aUrl)
      const [fromArray] = await load([aUrl])
      const { model } = await load({ model: aUrl })

      expect(fromArray).toBe(single)
      expect(model).toBe(single)
    })

    it('does not share results between different loader classes', async () => {
      class OtherFileLoader extends FileLoader {}
      const [first, second] = inCanvas(() => [
        useLoader(FileLoader, json),
        useLoader(OtherFileLoader, json)
      ])

      const firstResult = await first.load(aUrl)
      const secondResult = await second.load(aUrl)

      expect(secondResult).toEqual(firstResult)
      expect(secondResult).not.toBe(firstResult)
    })

    it('loads a url again after it is cleared', async () => {
      const { load, clear } = inCanvas(() => useLoader(FileLoader, json))

      const first = await load(aUrl)
      clear(aUrl)
      const second = await load(aUrl)

      expect(second).toEqual(first)
      expect(second).not.toBe(first)
    })

    it('clears every url of an array or record input', async () => {
      const { load, clear } = inCanvas(() => useLoader(FileLoader, json))

      const [a1, b1] = await load([aUrl, bUrl])
      clear([aUrl, bUrl])
      const { a: a2, b: b2 } = await load({ a: aUrl, b: bUrl })
      clear({ a: aUrl, b: bUrl })
      const [a3, b3] = await load([aUrl, bUrl])

      expect(new Set([a1, a2, a3]).size).toBe(3)
      expect(new Set([b1, b2, b3]).size).toBe(3)
    })

    it('retries a url whose load failed', async () => {
      const { load } = inCanvas(() => useLoader(FileLoader, json))

      const firstError = await load(missingUrl).catch((reason: unknown) => reason)
      const secondError = await load(missingUrl).catch((reason: unknown) => reason)

      expect(secondError).toBeInstanceOf(Error)
      expect(secondError).not.toBe(firstError)
    })

    it('keeps a newer result when a load started before clear() fails', async () => {
      const pending: { resolve: (value: string) => void; reject: (reason: Error) => void }[] =
        []

      class ControlledLoader {
        loadAsync() {
          return new Promise<string>((resolve, reject) => pending.push({ resolve, reject }))
        }
      }

      const { load, clear } = inCanvas(() => useLoader(ControlledLoader))

      const stale = load('a')
      clear('a')
      const fresh = load('a')
      pending[1]!.resolve('fresh')
      await fresh

      pending[0]!.reject(new Error('stale'))
      await stale.catch(() => {})

      const again = load('a')
      expect(pending).toHaveLength(2)
      await expect(again).resolves.toBe('fresh')
    })
  })
})
