---
'@threlte/extras': patch
---

`<Text>`: changing `font` or `sdfGlyphSize` now redraws the text when the new glyphs are ready and calls `onsync`. Previously the old text stayed on screen until something else requested a frame.
