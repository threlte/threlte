---
'@threlte/rapier': patch
---

Fix `<RigidBody>` starting at the wrong position when a parent object is scaled. The parent's scale was applied twice to the initial world position.
