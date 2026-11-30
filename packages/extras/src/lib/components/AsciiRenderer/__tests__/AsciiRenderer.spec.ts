import { describe, expect, it } from 'vitest'
import { tick } from 'svelte'
import { render } from '@threlte/test'
import AsciiRenderer from '../AsciiRenderer.svelte'

describe('<AsciiRenderer>', () => {
  it('takes over auto rendering while mounted and restores it on unmount', async () => {
    const { context, unmount } = render(AsciiRenderer)
    await tick()
    expect(context.autoRender.current).toBe(false)

    unmount()
    expect(context.autoRender.current).toBe(true)
  })
})
