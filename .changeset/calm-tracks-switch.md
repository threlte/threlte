---
'@threlte/extras': patch
---

`<Audio>` and `<PositionalAudio>`: changing `src` while the previous file is still loading no longer lets the previous file replace the new one when it finishes last. `onload` and `onerror` are no longer called for a source that has been replaced, or after the component is destroyed.
