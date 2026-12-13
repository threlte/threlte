---
'@threlte/extras': minor
---

`<AnimatedSpriteMaterial>` now works with WebGPU: import it from `@threlte/extras/webgpu`. It takes the same props, events and `play`/`pause` as on WebGL, and its shadows take the shape of the current frame. The frame is picked in the shader, so a material passed as `is` that isn't a node material is converted the way the renderer would convert it.

Both versions share a rewritten core, which brings these changes:

- **Sharing**: sprites with the same sheet share one texture and one copy of its frame data. A new `useAnimatedSpriteSheet` hook loads a sheet once; pass its `current` to the new `sheet` prop instead of `textureUrl` and `dataUrl`.
- **Timing**: each frame is shown for its own duration. Previously, a frame was held for the duration of the frame before it and the first frame was shown twice. Playback also catches up when frames are shorter than the time between renders, where before it slowed down. Time comes from Threlte's frame loop.
- **Events**: `onloop` fires as playback wraps to the first frame, and `onend` once the last frame has been shown for its duration, as documented. Both used to fire a frame early.
- **Sheets**: frames are read from where the JSON places them, so packed sheets work, not only grids. Aseprite's array format and the pingpong and pingpong_reverse tag directions are supported. A grid sheet with `rows` and `columns` but no `totalFrames` now uses every cell.
- **Fixes**: `flipX` now mirrors sprites whose frames aren't square correctly. The texture is always sRGB, and neighboring frames no longer bleed in with `filter="linear"` on WebGPU. With on-demand rendering, the canvas only re-renders when the frame changes. Invalid JSON data now throws an error instead of silently showing nothing.
