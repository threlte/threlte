<script lang="ts">
  import { T, useTask } from '@threlte/core/webgpu'
  import { untrack } from 'svelte'
  import { InstancedBufferAttribute, PointsNodeMaterial, Sprite, Vector3 } from 'three/webgpu'
  import {
    distance,
    exp,
    float,
    hash,
    instanceIndex,
    instancedBufferAttribute,
    length,
    materialColor,
    materialOpacity,
    mix,
    mod,
    pow,
    screenDPR,
    sin,
    smoothstep,
    step,
    uniform,
    uv,
    vec3
  } from 'three/tsl'

  interface Props {
    amount?: number
    radius?: number
    color?: string
    opacity?: number
    size?: number
    speed?: number
    direction?: [number, number, number]
  }

  let {
    amount = 100,
    radius = 100,
    color = '#ffffff',
    opacity = 1,
    size = 0.1,
    speed = 1,
    direction = [0, 0, 1]
  }: Props = $props()

  const diameter = $derived(radius * 2)

  const positions = new Float32Array(untrack(() => amount) * 3)

  untrack(() => {
    for (let i = 0; i < amount; i++) {
      positions[i * 3] = Math.random() * diameter - radius
      positions[i * 3 + 1] = Math.random() * diameter - radius
      positions[i * 3 + 2] = Math.random() * diameter - radius
    }
  })

  const positionAttribute = new InstancedBufferAttribute(positions, 3)
  const instancedPosition = instancedBufferAttribute(positionAttribute) as ReturnType<typeof vec3>

  const elapsedTime = uniform(0)
  const spawnRadius = uniform(untrack(() => radius))
  const speedU = uniform(untrack(() => speed))
  const directionU = uniform(new Vector3().fromArray(untrack(() => direction)).normalize())
  const sizeU = uniform(untrack(() => size))

  const offset = directionU.mul(speedU.mul(elapsedTime))
  // move stars in one direction and wrap them inside the cube
  const moved = mod(instancedPosition.add(offset), spawnRadius.mul(2.0)).sub(spawnRadius)
  const distanceToCenter = distance(moved, vec3(0.0))
  const visible = step(distanceToCenter, spawnRadius)

  // PointsNodeMaterial only supports point sizes when used with instanced
  // Sprites (WebGPU point primitives are limited to 1px), so the stars are
  // rendered as a single instanced sprite carrying one position per star.
  const distanceToSpriteCenter = length(uv().sub(0.5))
  const halo = exp(distanceToSpriteCenter.mul(distanceToSpriteCenter).mul(-24))
  const core = float(1).sub(smoothstep(0, 0.12, distanceToSpriteCenter))

  const twinklePhase = hash(instanceIndex).mul(Math.PI * 2)
  const twinkleSpeed = hash(instanceIndex.add(7919)).mul(2.5).add(1.5)
  const twinkle = sin(elapsedTime.mul(twinkleSpeed).add(twinklePhase)).mul(0.35).add(0.65)

  const tintRoll = hash(instanceIndex.add(32452))
  const coolTint = vec3(0.72, 0.84, 1)
  const warmTint = vec3(1, 0.84, 0.64)
  const starTint = mix(vec3(1), coolTint, step(0.65, tintRoll)).mul(
    mix(vec3(1), warmTint, step(tintRoll, 0.12))
  )

  const sizeVariation = pow(hash(instanceIndex.add(15485)), 3)
    .mul(1.2)
    .add(0.8)

  const material = new PointsNodeMaterial({
    transparent: true,
    depthWrite: false,
    positionNode: moved,
    sizeNode: sizeU.mul(sizeVariation).mul(visible).div(screenDPR),
    colorNode: materialColor.mul(starTint).mul(core.mul(2).add(1)),
    opacityNode: float(1)
      .sub(smoothstep(spawnRadius.mul(0.9), spawnRadius, distanceToCenter))
      .mul(halo)
      .mul(twinkle)
      .mul(materialOpacity)
  })

  const sprite = new Sprite(material)
  sprite.count = untrack(() => amount)
  sprite.frustumCulled = false

  $effect(() => {
    spawnRadius.value = radius
    speedU.value = speed
    sizeU.value = size
    directionU.value.set(...direction).normalize()
    material.color.set(color)
    material.opacity = opacity
  })

  useTask((delta) => {
    elapsedTime.value += delta
  })
</script>

<T is={sprite} />
