<script lang="ts">
  import type { Audio as ThreeAudio } from 'three'
  import Audio from '../../Audio/Audio.svelte'
  import AudioListener from '../../AudioListener/AudioListener.svelte'
  import PositionalAudio from '../../PositionalAudio/PositionalAudio.svelte'

  interface Props {
    type: 'Audio' | 'PositionalAudio'
    src: string
    onload: (buffer: AudioBuffer | null) => void
    onerror: (event: ErrorEvent) => void
    onref: (ref: ThreeAudio<AudioNode> | undefined) => void
  }

  let { type, src, onload, onerror, onref }: Props = $props()

  const Component = $derived(type === 'Audio' ? Audio : PositionalAudio)
</script>

<AudioListener />

<Component
  {src}
  {onload}
  {onerror}
  oncreate={onref}
/>
