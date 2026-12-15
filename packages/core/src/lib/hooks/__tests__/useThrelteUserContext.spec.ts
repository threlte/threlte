import { describe, it, expect, vi } from 'vitest'
import { get, type Readable } from 'svelte/store'
import { render } from '@threlte/test'
import Setup from './__fixtures__/Setup.svelte'
import Steps from './__fixtures__/Steps.svelte'
import { useThrelteUserContext } from '../useThrelteUserContext.js'

const inCanvas = <T>(create: () => T): T => {
  let result!: T
  render(Setup, {
    setup: () => {
      result = create()
    }
  })
  return result
}

describe('useThrelteUserContext', () => {
  it('sets an entry from an object and returns it', () => {
    const entry = { foo: 'bar' }
    const [result, store] = inCanvas(() => [
      useThrelteUserContext('ns', entry),
      useThrelteUserContext()
    ])

    expect(result).toBe(entry)
    expect(get(store)).toEqual({ ns: { foo: 'bar' } })
  })

  it('sets an entry from a function', () => {
    const result = inCanvas(() => useThrelteUserContext('ns', () => ({ foo: 'bar' })))

    expect(result).toEqual({ foo: 'bar' })
  })

  it('returns a store for a namespace', () => {
    const store = inCanvas(() => {
      useThrelteUserContext('ns', { foo: 'bar' })
      return useThrelteUserContext('ns')
    })

    expect(get(store)).toEqual({ foo: 'bar' })
  })

  it('returns undefined from a namespace store until the entry is set', async () => {
    let store!: Readable<Record<string, unknown>>
    const { rerender } = render(Steps, {
      setup: () => {
        store = useThrelteUserContext('ns')
      },
      steps: [() => useThrelteUserContext('ns', { foo: 'bar' })],
      step: 0
    })

    const values: unknown[] = []
    store.subscribe((value) => values.push(value))

    await rerender({ step: 1 })
    expect(values).toEqual([undefined, { foo: 'bar' }])
  })

  it('does not expose a setter on the whole-context store', () => {
    const store = inCanvas(() => useThrelteUserContext())

    expect(store).not.toHaveProperty('set')
    expect(store).not.toHaveProperty('update')
  })

  describe('existing entries', () => {
    it('skips setting by default and returns the existing entry', () => {
      const first = { foo: 'bar' }
      const factory = vi.fn(() => ({ foo: 'baz' }))
      const second = inCanvas(() => {
        useThrelteUserContext('ns', first)
        return useThrelteUserContext('ns', factory)
      })

      expect(second).toBe(first)
      expect(factory).not.toHaveBeenCalled()
    })

    it('skips setting with existing: "skip"', () => {
      const first = { foo: 'bar' }
      const second = inCanvas(() => {
        useThrelteUserContext('ns', first)
        return useThrelteUserContext('ns', { foo: 'baz' }, { existing: 'skip' })
      })

      expect(second).toBe(first)
      expect(first).toEqual({ foo: 'bar' })
    })

    it('merges into the existing entry in place with existing: "merge"', () => {
      const first: Record<string, string> = { foo: 'bar', keep: 'me' }
      const second = inCanvas(() => {
        useThrelteUserContext('ns', first)
        return useThrelteUserContext('ns', () => ({ foo: 'baz', added: 'yes' }), {
          existing: 'merge'
        })
      })

      expect(second).toBe(first)
      expect(first).toEqual({ foo: 'baz', keep: 'me', added: 'yes' })
    })

    it('replaces the existing entry with existing: "replace"', () => {
      const first = { foo: 'bar', keep: 'me' }
      const replacement = { foo: 'baz' }
      const [second, store] = inCanvas(() => {
        useThrelteUserContext('ns', first)
        return [
          useThrelteUserContext('ns', replacement, { existing: 'replace' }),
          useThrelteUserContext('ns')
        ] as const
      })

      expect(second).toBe(replacement)
      expect(get(store)).toBe(replacement)
      expect(first).toEqual({ foo: 'bar', keep: 'me' })
    })

    it('notifies namespace subscribers on merge and replace', async () => {
      let store!: Readable<Record<string, unknown>>
      const { rerender } = render(Steps, {
        setup: () => {
          useThrelteUserContext('ns', { foo: 'bar' })
          store = useThrelteUserContext('ns')
        },
        steps: [
          () => useThrelteUserContext('ns', { merged: true }, { existing: 'merge' }),
          () => useThrelteUserContext('ns', { replaced: true }, { existing: 'replace' })
        ],
        step: 0
      })

      const listener = vi.fn()
      store.subscribe(listener)
      listener.mockClear()

      await rerender({ step: 1 })
      expect(listener).toHaveBeenLastCalledWith({ foo: 'bar', merged: true })

      await rerender({ step: 2 })
      expect(listener).toHaveBeenLastCalledWith({ replaced: true })
    })
  })

  it('scopes entries to each canvas', () => {
    inCanvas(() => useThrelteUserContext('ns', { foo: 'bar' }))
    const store = inCanvas(() => useThrelteUserContext('ns'))

    expect(get(store)).toBeUndefined()
  })

  it('throws outside of a canvas', () => {
    expect(() => useThrelteUserContext()).toThrow()
  })
})
