<!--
@component DissolveMaterial based on [this tutorial by Wawa
Sensei](https://www.youtube.com/watch?v=ma9t7HAOZRg) which in turn is based on
[this shader by
Faraz](https://twitter.com/cantBeFaraz/status/1678007542817882112). The material
is based on `MeshStandardNodeMaterial` and supports all its props.
-->

<script lang="ts">
  import { T, useTask } from '@threlte/core/webgpu'
  import { MeshStandardNodeMaterial, Color } from 'three/webgpu'
  import {
    clamp,
    materialColor,
    materialOpacity,
    mix,
    mx_fractal_noise_float,
    positionLocal,
    step,
    uniform
  } from 'three/tsl'
  import type { DissolveMaterialProps } from './types'

  const uThickness = uniform(0.1)
  const uColor = uniform(new Color('#ffffff'))
  const uProgress = uniform(0)
  const uSeed = uniform(Math.random())
  const uScale = uniform(1)

  const material = new MeshStandardNodeMaterial({
    transparent: true,
    toneMapped: false
  })

  // The original gl-noise fBm sampled simplex noise with persistence 0.3,
  // added seed * 100 to the position, divided by the sum of the octave
  // amplitudes and normalized [-1, 1] to [0, 1]. Mirror that here.
  const NOISE_AMPLITUDE_SUM = 1 + 0.3 + 0.09 + 0.027 + 0.0081
  const noisePosition = positionLocal.add(uSeed.mul(100.0)).mul(uScale)
  const noise = clamp(
    mx_fractal_noise_float(noisePosition, 5, 2.0, 0.3).div(NOISE_AMPLITUDE_SUM).mul(0.6).add(0.5),
    0,
    1
  )

  const alpha = step(uProgress.oneMinus(), noise)
  const border = step(uProgress.oneMinus().sub(uThickness), noise).sub(alpha)

  material.colorNode = mix(materialColor, uColor, border)
  material.opacityNode = alpha.add(border).mul(materialOpacity)

  let { progress, scale, ref = $bindable(), children, ...props }: DissolveMaterialProps = $props()

  ref = material

  $effect.pre(() => {
    uProgress.value = progress
  })

  $effect.pre(() => {
    uScale.value = scale
  })

  useTask((delta) => {
    uSeed.value += delta * 0.001
  })
</script>

<T
  is={material}
  {...props}
>
  {@render children?.({ ref: material })}
</T>
