# @threlte/studio

## 0.4.5

### Patch Changes

- 8ddf74c: Bundle only the icons Studio uses instead of all of `@mdi/js`
- e9fd067: Remove the CommonJS build of the Vite plugin, which could not be loaded
- 4cf3237: Remove the `index-to-position` dependency
- e9fd067: Upgrade `magic-string` to v1
- 8ddf74c: Upgrade `vite-dev-rpc` to v2

## 0.4.4

### Patch Changes

- f85bc6d: [@threlte/studio] Fix light shadow type errors against three r183+

## 0.4.3

### Patch Changes

- bfd06cd: Exclude test files and **tests** directories from published packages

## 0.4.2

### Patch Changes

- da99fff: Run `knip` and prune unused dependencies and exports

## 0.4.1

### Patch Changes

- 35e4303: fix(studio): constrain scene hierarchy pane width and enable horizontal scroll for deeply nested tree items

## 0.4.0

### Minor Changes

- 395c9cd: Deprecate watch, which will be removed in Threlte 9, and recommend observe or $effect

## 0.3.0

### Minor Changes

- d7203d0: Introduce the 'running' option for useTask

## 0.2.1

### Patch Changes

- c1623a9: Update camera-controls and remove patch

## 0.2.0

### Minor Changes

- ffc74ea: update "module" and "moduleResolution" to "NodeNext" and adjust all relative imports

## 0.1.11

### Patch Changes

- 8eeafcb: Use snippet based Portal component

## 0.1.10

### Patch Changes

- 2d5dd10: add userData variable check for `selectable`

## 0.1.9

### Patch Changes

- 6ef7086: Improve internal types

## 0.1.8

### Patch Changes

- 1243af8: [chore] type imports adjustments

## 0.1.7

### Patch Changes

- 088f6a7: downgrade typescript to 5.4.5 to ensure compatibility
- d8392bf: Improve TS Configs

## 0.1.6

### Patch Changes

- 4fdc0dc: Upgrade Eslint to v9

## 0.1.5

### Patch Changes

- dc88715: Studio Svelte 5 migration, cleanup and fixes

## 0.1.4

### Patch Changes

- 0ba3ebe: update deps

## 0.1.3

### Patch Changes

- f0ed2fe: Fix HMR for StaticState when a member is removed in code

## 0.1.2

### Patch Changes

- 6726484: Ignore studio keyboard hotkey inputs when an input is focused

## 0.1.1

### Patch Changes

- deb42dd: Bundle the vite plugin with tsup instead of svelte-package

## 0.1.0

### Minor Changes

- dc42a73: Fix: Export vite plugin from '@threlte/studio/vite'
- 2965b29: Add StaticState
- ca5fac6: Add transactions to TransactionQueue events

### Patch Changes

- 9582a37: Initial Release
- b7e6927: Adapt new core Attachment API
- f9c1f2d: Refactor component parsing and mutation
- fb5fbcb: Fix shader imports
- c337c90: Fix Svelte compiler output for "runed" TS file.
- b7045f5: Svelte dependency update
- cf0ef7c: Remove object from selection when it's removed from the scene
- 32c76bf: FIx the studio plugin (add extensions to imports)
- fa8a61c: Bump Svelte compiler version
- 2ac3d48: Dependency updates
- 0e45731: Remove deprecated onBeforeRender callback
- aa64b9a: fix: Downgrade TS on studio
- 1b3bd0e: Several minor fixes, adapt vite plugin export to documentation
- 0f3dd0d: Use dom property of useThrelte context
- c9a65a3: Bump core dependency version
- cec4b57: update deps
- 995e592: Implement type guard utility, clean up
- cc4ccf2: Update Three.js
- 60fcc29: Bump dev dependencies
- f619a72: Fix dependencies
- 92254dd: Do not try to remove studio objects from selection (prevents infinite loop)
- f02bbbf: Use SvelteSet from svelte/reactivity
- 6016286: Adapt plugins to new plugin API
- a257643: Update Svelte + Three.js deps
- 98b9789: Adapt oncreate API design
- 6b905b0: New gizmo implementation
- 1b808c5: material recompilation on transparency change

## 0.1.0-next.27

### Minor Changes

- 2965b29: Add StaticState

### Patch Changes

- f9c1f2d: Refactor component parsing and mutation

## 0.1.0-next.26

### Patch Changes

- 0f3dd0d: Use dom property of useThrelte context

## 0.1.0-next.25

### Patch Changes

- a257643: Update Svelte + Three.js deps

## 0.1.0-next.24

### Patch Changes

- 6b905b0: New gizmo implementation

## 0.1.0-next.23

### Patch Changes

- c9a65a3: Bump core dependency version

## 0.1.0-next.22

### Patch Changes

- 1b808c5: material recompilation on transparency change

## 0.1.0-next.21

### Patch Changes

- 92254dd: Do not try to remove studio objects from selection (prevents infinite loop)

## 0.1.0-next.20

### Patch Changes

- f619a72: Fix dependencies

## 0.1.0-next.19

### Patch Changes

- 1b3bd0e: Several minor fixes, adapt vite plugin export to documentation

## 0.1.0-next.18

### Patch Changes

- 32c76bf: FIx the studio plugin (add extensions to imports)

## 0.1.0-next.17

### Patch Changes

- aa64b9a: fix: Downgrade TS on studio
- 60fcc29: Bump dev dependencies

## 0.1.0-next.16

### Patch Changes

- cec4b57: update deps

## 0.1.0-next.15

### Patch Changes

- 6016286: Adapt plugins to new plugin API

## 0.1.0-next.14

### Patch Changes

- b7045f5: Svelte dependency update

## 0.1.0-next.13

### Patch Changes

- 995e592: Implement type guard utility, clean up

## 0.1.0-next.12

### Patch Changes

- 2ac3d48: Dependency updates

## 0.1.0-next.11

### Patch Changes

- b7e6927: Adapt new core Attachment API

## 0.1.0-next.10

### Patch Changes

- 98b9789: Adapt oncreate API design

## 0.1.0-next.9

### Minor Changes

- dc42a73: Fix: Export vite plugin from '@threlte/studio/vite'

## 0.1.0-next.8

### Patch Changes

- cf0ef7c: Remove object from selection when it's removed from the scene

## 0.1.0-next.7

### Minor Changes

- ca5fac6: Add transactions to TransactionQueue events

## 0.0.1-next.6

### Patch Changes

- 0e45731: Remove deprecated onBeforeRender callback
- cc4ccf2: Update Three.js

## 0.0.1-next.5

### Patch Changes

- f02bbbf: Use SvelteSet from svelte/reactivity

## 0.0.1-next.4

### Patch Changes

- fb5fbcb: Fix shader imports

## 0.0.1-next.3

### Patch Changes

- c337c90: Fix Svelte compiler output for "runed" TS file.

## 0.0.1-next.2

### Patch Changes

- fa8a61c: Bump Svelte compiler version

## 0.0.1-next.1

### Patch Changes

- 9582a37: Initial Release
