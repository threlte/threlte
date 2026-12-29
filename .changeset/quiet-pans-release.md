---
'@threlte/extras': patch
---

`useGamepad`: release held buttons and sticks when the gamepad or XR controller disconnects. Before, a button or stick that was in use at that moment stayed active. Polling now stops again once the release has been emitted, and a disconnecting controller is matched by its index so another controller of the same model no longer releases the tracked one.
