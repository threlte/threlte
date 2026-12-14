<script lang="ts">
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

  const effects = {
    'fade-up-skew-individual': { stagger: 50, translateY: 30, skewY: 10 },
    'fade-individual': { stagger: 150, translateY: 0, skewY: 0 },
    fade: { stagger: 0, translateY: 0, skewY: 0 },
    'fade-up': { stagger: 0, translateY: 5, skewY: 0 }
  }

  const letterDuration = 1000

  let letters: HTMLElement[] = $state.raw([])

  const effectSettings = $derived(effects[type])

  const completeDuration = $derived(
    letters.length === 0 ? 0 : effectSettings.stagger * letters.length + letterDuration
  )

  const transform = (node: HTMLDivElement) => {
    const originalInnerHTML = node.innerHTML

    node.innerHTML =
      node.textContent?.replace(
        /\S/g,
        "<span class='letter' style='display: inline-block'>$&</span>"
      ) ?? ''
    letters = Array.from(node.querySelectorAll<HTMLElement>('.letter'))
    return {
      destroy() {
        letters = []
        node.innerHTML = originalInnerHTML
      }
    }
  }

  $effect(() => {
    const time = clamp(
      mapLinear(progress, _in.start, _in.end, 0, completeDuration),
      0,
      completeDuration
    )

    letters.forEach((letter, index) => {
      const letterProgress = clamp(
        (time - effectSettings.stagger * (index + 1)) / letterDuration,
        0,
        1
      )
      const eased = 1 - (1 - letterProgress) ** 3
      const remaining = 1 - eased

      letter.style.opacity = `${eased}`

      if (effectSettings.translateY !== 0 || effectSettings.skewY !== 0) {
        letter.style.transform = `translateY(${effectSettings.translateY * remaining}px) skewY(${effectSettings.skewY * remaining}deg)`
      }
    })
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
