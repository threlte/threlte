<script lang="ts">
  import { createTimeline, type Timeline } from 'animejs'
  import { clamp, mapLinear } from 'three/src/math/MathUtils.js'

  interface Props {
    type?: 'fade-up-skew-individual' | 'fade' | 'fade-individual' | 'fade-up'
    progress: number
    id: string
    in: {
      start: number
      end: number
    }
    out?:
      | {
          start: number
          end: number
        }
      | undefined
    children?: import('svelte').Snippet
    [key: string]: any
  }

  let {
    type = 'fade',
    progress,
    id,
    in: _in,
    out: _out = undefined,
    children,
    ...rest
  }: Props = $props()

  let timeline: Timeline | undefined = $state()

  let completeDuration = $state(0)

  const initializeTimeline = () => {
    timeline = createTimeline({ autoplay: false })

    if (type === 'fade-up-skew-individual') {
      // get all letter elements
      timeline.add(`#${id} .letter`, {
        translateY: [30, 0],
        skewY: [10, 0],
        opacity: [0, 1],
        ease: 'outCubic',
        duration: 1000,
        delay: (_el, i) => 50 * ((i ?? 0) + 1)
      })
    } else if (type === 'fade-individual') {
      timeline.add(`#${id} .letter`, {
        opacity: [0, 1],
        ease: 'outCubic',
        duration: 1000,
        delay: (_el, i) => 150 * ((i ?? 0) + 1)
      })
    } else if (type === 'fade') {
      timeline.add(`#${id} .letter`, {
        opacity: [0, 1],
        ease: 'outCubic',
        duration: 1000
      })
    } else if (type === 'fade-up') {
      timeline.add(`#${id} .letter`, {
        opacity: [0, 1],
        translateY: [5, 0],
        ease: 'outCubic',
        duration: 1000
      })
    }

    completeDuration = timeline.duration

    timeline = timeline
  }

  const transform = (node: HTMLDivElement) => {
    const originalInnerHTML = node.innerHTML

    node.innerHTML =
      node.textContent?.replace(
        /\S/g,
        "<span class='letter' style='display: inline-block'>$&</span>"
      ) ?? ''
    initializeTimeline()
    return {
      destroy() {
        timeline?.pause()
        timeline = undefined
        node.innerHTML = originalInnerHTML
      }
    }
  }

  $effect(() => {
    if (timeline)
      timeline.seek(
        clamp(mapLinear(progress, _in.start, _in.end, 0, completeDuration), 0, completeDuration)
      )
  })

  let opacity = $derived(_out ? clamp(mapLinear(progress, _out.start, _out.end, 1, 0), 0, 1) : 1)
</script>

<div
  {id}
  {...rest}
  use:transform
  style="opacity: {opacity}"
>
  {@render children?.()}
</div>
