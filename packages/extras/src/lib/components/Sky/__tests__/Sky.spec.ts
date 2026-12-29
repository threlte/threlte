import { render } from '@threlte/test'
import { tick } from 'svelte'
import { CubeCamera } from 'three'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Sky from '../Sky.svelte'

describe('<Sky> setEnvironment', () => {
  beforeEach(() => {
    vi.spyOn(CubeCamera.prototype, 'update').mockImplementation(() => {})
  })

  it('sets the environment when switched on after mounting', async () => {
    const { scene, advance, rerender } = render(Sky, { props: { setEnvironment: false } })
    advance()
    await tick()
    expect(scene.environment).toBeNull()

    await rerender({ setEnvironment: true })
    advance()
    await tick()
    expect(scene.environment).not.toBeNull()
  })

  it('renders the environment again after being switched back on', async () => {
    const { advance, rerender } = render(Sky, { props: { setEnvironment: true } })
    advance()
    await tick()

    // the sun moves while the environment is switched off
    await rerender({ setEnvironment: false, elevation: 45 })
    advance()
    await tick()
    vi.mocked(CubeCamera.prototype.update).mockClear()

    await rerender({ setEnvironment: true })
    advance()
    await tick()
    expect(CubeCamera.prototype.update).toHaveBeenCalled()
  })
})
