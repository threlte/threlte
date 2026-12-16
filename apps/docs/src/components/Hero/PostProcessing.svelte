<script lang="ts">
  import { useTask, useThrelte } from '@threlte/core/webgpu'
  import { ACESFilmicToneMapping, RenderPipeline, SRGBColorSpace } from 'three/webgpu'
  import {
    blendDodge,
    min,
    mix,
    pass,
    rand,
    renderOutput,
    sRGBTransferEOTF,
    sRGBTransferOETF,
    uniform,
    uv,
    vec3,
    vec4
  } from 'three/tsl'
  import { bloom } from 'three/addons/tsl/display/BloomNode.js'
  import { fxaa } from 'three/addons/tsl/display/FXAANode.js'

  let {
    bloomIntensity = 2,
    bloomRadius = 0.6,
    bloomLuminanceSmoothing = 0.025,
    brightness = 0,
    contrast = 0,
    noiseIntensity = 0.03
  }: {
    bloomIntensity: number
    bloomRadius: number
    bloomLuminanceSmoothing: number
    brightness: number
    contrast: number
    noiseIntensity: number
  } = $props()

  const { renderer, scene, camera, autoRender, renderStage } = useThrelte()

  // BloomNode sums its five mip levels where the old postprocessing mipmap blur
  // attenuated coarser levels exponentially while upsampling. These values map
  // the old effect parameters onto the equivalent BloomNode intensities/radii.
  const BLOOM_STRENGTH_SCALE = 0.5
  const BLOOM_RADIUS_SCALE = 0.25
  const BLOOM_MIP_RATIO = 0.2

  const pipeline = new RenderPipeline(renderer)
  // tone mapping and color space conversion are applied explicitly in the node graph
  pipeline.outputColorTransform = false

  // uniforms keep the node graph stable while Theatre animates the props
  const bloomStrength = uniform(bloomIntensity * BLOOM_STRENGTH_SCALE)
  const bloomRadiusU = uniform(bloomRadius * BLOOM_RADIUS_SCALE)
  const bloomThresholdU = uniform(0.5)
  const bloomSmoothWidth = uniform(bloomLuminanceSmoothing)
  const brightnessU = uniform(brightness)
  const contrastMul = uniform(contrast > 0 ? 1 / Math.max(1 - contrast, 1e-4) : 1 + contrast)
  const noiseOpacity = uniform(noiseIntensity)

  $effect.pre(() => {
    bloomStrength.value = bloomIntensity * BLOOM_STRENGTH_SCALE
  })

  $effect.pre(() => {
    bloomRadiusU.value = bloomRadius * BLOOM_RADIUS_SCALE
  })

  $effect.pre(() => {
    bloomSmoothWidth.value = bloomLuminanceSmoothing
  })

  $effect.pre(() => {
    brightnessU.value = brightness
    contrastMul.value = contrast > 0 ? 1 / Math.max(1 - contrast, 1e-4) : 1 + contrast
  })

  $effect.pre(() => {
    noiseOpacity.value = noiseIntensity
  })

  $effect(() => {
    const cam = $camera

    const scenePass = pass(scene, cam)
    const scenePassColor = scenePass.getTextureNode('output')

    // pass order mirrors the old composer: FXAA on the raw scene, noise,
    // brightness/contrast in sRGB, bloom blended with screen, then tone mapping
    // FXAANode is a vec4 node but its class type is not generic, cast for typing
    const antialiased = fxaa(scenePassColor) as unknown as ReturnType<typeof vec4>

    // bloom samples the antialiased scene pass, before noise and grading
    const bloomNode = bloom(antialiased, bloomStrength, bloomRadiusU, bloomThresholdU)
    bloomNode.smoothWidth = bloomSmoothWidth
    // Old mipmap blur attenuates coarser levels exponentially
    let mipWeight = 1
    for (let i = 0; i < bloomNode.bloomTintColors.length; i++) {
      bloomNode.bloomTintColors[i].setScalar(mipWeight)
      mipWeight *= BLOOM_MIP_RATIO
    }

    let rgb = antialiased.rgb
    const alpha = antialiased.a

    // static noise blended with color dodge
    const noise = vec3(rand(uv()))
    rgb = mix(rgb, blendDodge(rgb, noise), noiseOpacity)

    // brightness/contrast runs in sRGB space
    const srgb = sRGBTransferOETF(rgb) as ReturnType<typeof vec3>
    const gradedSrgb = srgb.add(brightnessU.sub(0.5)).mul(contrastMul).add(0.5)
    rgb = sRGBTransferEOTF(gradedSrgb.max(0.0)) as ReturnType<typeof vec3>

    // BloomEffect uses SCREEN blending (dst + src - min(dst * src, 1)), which
    // stays well-behaved for HDR values > 1 where the classic oneMinus form
    // would fold back and create coloured contour bands.
    rgb = rgb.add(bloomNode.rgb).sub(min(rgb.mul(bloomNode.rgb), 1.0))

    const output = renderOutput(vec4(rgb, alpha), ACESFilmicToneMapping, SRGBColorSpace)
    // keep the scene coverage in alpha and the additive glow in rgb, matching
    // how the old WebGL composer output was composited over the page
    output.premultipliedAlpha = false

    pipeline.outputNode = output
    pipeline.needsUpdate = true
  })

  // When using the render pipeline, we need to disable autoRender
  $effect(() => {
    const before = autoRender.current
    autoRender.set(false)
    return () => {
      autoRender.set(before)
    }
  })

  useTask(
    () => {
      pipeline.render()
    },
    { stage: renderStage, autoInvalidate: false }
  )
</script>
