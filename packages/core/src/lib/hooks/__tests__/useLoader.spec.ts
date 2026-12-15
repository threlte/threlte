import { describe, it, expect, vi } from 'vitest'
import { get } from 'svelte/store'
import { render } from '@threlte/test'
import Setup from './__fixtures__/Setup.svelte'
import { useLoader } from '../useLoader.js'

const createDeferred = <T>() => {
  let resolve!: (value: T) => void
  let reject!: (reason: unknown) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

const createAsyncLoader = () => {
  const loadAsync = vi.fn(
    async (url: string, _onProgress?: (event: ProgressEvent) => void) => `loaded:${url}`
  )

  class AsyncLoader {
    loadAsync(url: string, onProgress?: (event: ProgressEvent) => void) {
      return loadAsync(url, onProgress)
    }
  }

  return { AsyncLoader, loadAsync }
}

const withLoader = <T>(create: () => T): T => {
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
    const { AsyncLoader } = createAsyncLoader()
    const { load } = withLoader(() => useLoader(AsyncLoader))

    const store = load('a.glb')
    await expect(store).resolves.toBe('loaded:a.glb')
    expect(get(store)).toBe('loaded:a.glb')
  })

  it('loads an array of urls in order', async () => {
    const { AsyncLoader } = createAsyncLoader()
    const { load } = withLoader(() => useLoader(AsyncLoader))

    await expect(load(['a.glb', 'b.glb'])).resolves.toEqual(['loaded:a.glb', 'loaded:b.glb'])
  })

  it('loads a record of urls by key', async () => {
    const { AsyncLoader } = createAsyncLoader()
    const { load } = withLoader(() => useLoader(AsyncLoader))

    await expect(load({ first: 'a.glb', second: 'b.glb' })).resolves.toEqual({
      first: 'loaded:a.glb',
      second: 'loaded:b.glb'
    })
  })

  it('applies a transform to the result', async () => {
    const { AsyncLoader } = createAsyncLoader()
    const { load } = withLoader(() => useLoader(AsyncLoader))

    await expect(
      load('a.glb', { transform: (result: string) => result.toUpperCase() })
    ).resolves.toBe('LOADED:A.GLB')
  })

  it('passes onProgress to an async loader', async () => {
    const { AsyncLoader, loadAsync } = createAsyncLoader()
    const { load } = withLoader(() => useLoader(AsyncLoader))
    const onProgress = vi.fn()

    await load('a.glb', { onProgress })
    expect(loadAsync).toHaveBeenCalledWith('a.glb', onProgress)
  })

  it('supports loaders with a callback-based load method', async () => {
    const progressEvent = new ProgressEvent('progress')

    class SyncLoader {
      load(
        url: string,
        onLoad: (data: string) => void,
        onProgress?: (event: ProgressEvent) => void
      ) {
        onProgress?.(progressEvent)
        onLoad(`sync:${url}`)
      }
    }

    const { load } = withLoader(() => useLoader(SyncLoader))
    const onProgress = vi.fn()

    await expect(load('a.glb', { onProgress })).resolves.toBe('sync:a.glb')
    expect(onProgress).toHaveBeenCalledWith(progressEvent)
  })

  it('rejects when a callback-based loader errors', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const failure = new Error('failed')

    class SyncLoader {
      load(
        _url: string,
        _onLoad: (data: string) => void,
        _onProgress?: (event: ProgressEvent) => void,
        onError?: (event: unknown) => void
      ) {
        onError?.(failure)
      }
    }

    const { load } = withLoader(() => useLoader(SyncLoader))
    const store = load('a.glb')

    await expect(store).rejects.toBe(failure)
    expect(get(store.error)).toBe(failure)
  })

  it('passes constructor args and calls extend', () => {
    const extend = vi.fn()

    class LoaderWithArgs {
      constructor(public readonly path: string) {}
      async loadAsync(url: string) {
        return url
      }
    }

    const { loader } = withLoader(() => useLoader(LoaderWithArgs, { args: ['/assets/'], extend }))

    expect(loader.path).toBe('/assets/')
    expect(extend).toHaveBeenCalledWith(loader)
  })

  describe('cache', () => {
    it('reuses a pending load for the same loader and url', async () => {
      const { AsyncLoader, loadAsync } = createAsyncLoader()
      const [first, second] = withLoader(() => [useLoader(AsyncLoader), useLoader(AsyncLoader)])

      const results = await Promise.all([first.load('a.glb'), second.load('a.glb')])

      expect(results).toEqual(['loaded:a.glb', 'loaded:a.glb'])
      expect(loadAsync).toHaveBeenCalledOnce()
    })

    it('shares cached urls between single, array and record inputs', async () => {
      const { AsyncLoader, loadAsync } = createAsyncLoader()
      const { load } = withLoader(() => useLoader(AsyncLoader))

      await load('a.glb')
      await load(['a.glb'])
      await load({ model: 'a.glb' })

      expect(loadAsync).toHaveBeenCalledOnce()
    })

    it('does not share results between different loader classes', async () => {
      const first = createAsyncLoader()
      const second = createAsyncLoader()
      const [firstLoader, secondLoader] = withLoader(() => [
        useLoader(first.AsyncLoader),
        useLoader(second.AsyncLoader)
      ])

      await firstLoader.load('a.glb')
      await secondLoader.load('a.glb')

      expect(first.loadAsync).toHaveBeenCalledOnce()
      expect(second.loadAsync).toHaveBeenCalledOnce()
    })

    it('reloads a url after it is cleared', async () => {
      const { AsyncLoader, loadAsync } = createAsyncLoader()
      const { load, clear } = withLoader(() => useLoader(AsyncLoader))

      await load('a.glb')
      clear('a.glb')
      await load('a.glb')

      expect(loadAsync).toHaveBeenCalledTimes(2)
    })

    it('clears every url of an array or record input', async () => {
      const { AsyncLoader, loadAsync } = createAsyncLoader()
      const { load, clear } = withLoader(() => useLoader(AsyncLoader))

      await load(['a.glb', 'b.glb'])
      clear(['a.glb', 'b.glb'])
      await load({ first: 'a.glb', second: 'b.glb' })
      clear({ first: 'a.glb', second: 'b.glb' })
      await load(['a.glb', 'b.glb'])

      expect(loadAsync).toHaveBeenCalledTimes(6)
    })

    it('retries a url whose load was rejected', async () => {
      vi.spyOn(console, 'error').mockImplementation(() => {})
      const { AsyncLoader, loadAsync } = createAsyncLoader()
      loadAsync.mockRejectedValueOnce(new Error('network'))
      const { load } = withLoader(() => useLoader(AsyncLoader))

      await expect(load('a.glb')).rejects.toThrow('network')
      await expect(load('a.glb')).resolves.toBe('loaded:a.glb')

      expect(loadAsync).toHaveBeenCalledTimes(2)
    })

    it('keeps a newer entry when a cleared load rejects', async () => {
      vi.spyOn(console, 'error').mockImplementation(() => {})
      const { AsyncLoader, loadAsync } = createAsyncLoader()
      const stale = createDeferred<string>()
      loadAsync.mockReturnValueOnce(stale.promise)
      const { load, clear } = withLoader(() => useLoader(AsyncLoader))

      const staleStore = load('a.glb')
      clear('a.glb')
      await load('a.glb')

      stale.reject(new Error('stale'))
      await expect(staleStore).rejects.toThrow('stale')

      await load('a.glb')
      expect(loadAsync).toHaveBeenCalledTimes(2)
    })
  })
})
