<script lang="ts">
  interface Props {
    setup: () => void
  }

  const props: Props = $props()

  props.setup()
</script>
