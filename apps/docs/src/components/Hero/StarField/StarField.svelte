<script lang="ts">
  import { T, useTask } from '@threlte/core/webgpu'
  import { untrack } from 'svelte'
  import { InstancedBufferAttribute, PointsNodeMaterial, Sprite, Vector3 } from 'three/webgpu'
  import {
    distance,
    float,
    instancedBufferAttribute,
    materialOpacity,
    mod,
    smoothstep,
    step,
    uniform,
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

  const positions = new Float32Array(amount * 3)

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
  const spawnRadius = uniform(radius)
  const speedU = uniform(speed)
  const directionU = uniform(new Vector3().fromArray(untrack(() => direction)).normalize())
  const sizeU = uniform(size)

  const offset = directionU.mul(speedU.mul(elapsedTime))
  // move stars in one direction and wrap them inside the cube
  const moved = mod(instancedPosition.add(offset), spawnRadius.mul(2.0)).sub(spawnRadius)
  const distanceToCenter = distance(moved, vec3(0.0))
  const visible = step(distanceToCenter, spawnRadius)

  // PointsNodeMaterial only supports point sizes when used with instanced
  // Sprites (WebGPU point primitives are limited to 1px), so the stars are
  // rendered as a single instanced sprite carrying one position per star.
  const material = new PointsNodeMaterial({
    transparent: true,
    positionNode: moved,
    sizeNode: sizeU.mul(visible),
    opacityNode: float(1)
      .sub(smoothstep(spawnRadius.mul(0.9), spawnRadius, distanceToCenter))
      .mul(materialOpacity)
  })

  const sprite = new Sprite(material)
  sprite.count = amount
  sprite.frustumCulled = false

  $effect.pre(() => {
    spawnRadius.value = radius
  })

  $effect.pre(() => {
    speedU.value = speed
  })

  $effect.pre(() => {
    sizeU.value = size
  })

  $effect.pre(() => {
    directionU.value.set(...direction).normalize()
  })

  $effect.pre(() => {
    material.color.set(color)
    material.opacity = opacity
  })

  useTask((delta) => {
    elapsedTime.value += delta
  })
</script>

<T is={sprite} />
