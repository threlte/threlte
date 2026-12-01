---
'@threlte/core': patch
'@threlte/extras': patch
'@threlte/theatre': patch
---

Fix reactivity regressions from the runes migration: `<AsciiRenderer>` no longer loops on mount, `<TransformControls>` auto-pause no longer loops with custom controls that have a reactive `enabled`, changing the scene via `scene.set()` or the `scene` prop now invalidates the frame, `VERSION` is `9`, and `@threlte/theatre` requires Svelte 5
