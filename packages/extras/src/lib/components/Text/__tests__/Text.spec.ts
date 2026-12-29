import { render } from '@threlte/test'
import { flushSync, tick } from 'svelte'
import { Text as TroikaText } from 'troika-three-text'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Text from '../Text.svelte'

// Keep the test offline
vi.mock(import('troika-three-text'), async (importOriginal) => ({
  ...(await importOriginal()),
  preloadFont: vi.fn()
}))

// `<Text>` calls `sync` one `tick` after its effects have run
const settle = async () => {
  flushSync()
  await tick()
}

describe('<Text>', () => {
  beforeEach(() => {
    vi.spyOn(TroikaText.prototype, 'sync').mockImplementation((callback) => {
      if (typeof callback === 'function') callback()
    })
  })

  it.each([
    ['fontSize', 1, 2],
    ['font', 'a.woff', 'b.woff'],
    ['sdfGlyphSize', 64, 128]
  ])('syncs when %s changes', async (prop, initial, next) => {
    const onsync = vi.fn()
    const { rerender } = render(Text, { props: { text: 'Hello', onsync, [prop]: initial } })
    await settle()
    onsync.mockClear()

    await rerender({ [prop]: next })
    await settle()

    expect(onsync).toHaveBeenCalledOnce()
  })
})
