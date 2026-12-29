<script lang="ts">
  import { SparkRenderer } from '@sparkjsdev/spark'
  import { T, useThrelte } from '@threlte/core'

  const { renderer, invalidate } = useThrelte()

  const spark = new SparkRenderer({ renderer, maxPixelRadius: 128, onDirty: invalidate })
</script>

<T is={spark} />
