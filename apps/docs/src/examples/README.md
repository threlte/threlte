# Threlte Examples

This directory houses all examples that are part of the Threlte docs. Examples are available as part of individual module documentations (such as `/rapier/rigid-body`) or can be referenced in sections that span certain topics, such as "Loading Assets".

## Structure

- **An example can only use relative modules or npm modules**, meaning there **must not** be any imports with path aliases (e.g. `$examples/Component.svelte`) or other path qualifiers.

- An example must be contained in a directory with the name of the example. This directory must contain an `App.svelte` file that is the entry point to the example.

- Only relative imports are allowed (e.g. `import importName from './directory/moduleName'`)

- Svelte components can have TypeScript `<script>` blocks.

- The entry point to an example must be **"App.svelte"**.

## Example

Use the [template](./template) as a starting point for your example

## Sharing files between steps of a tutorial

A tutorial that builds up in steps usually keeps one directory per step
(`my-tutorial/step-1`, `my-tutorial/step-2`, …). Files that every step uses —
scene pieces, constants — go in a `my-tutorial/shared` directory next to them,
and a step imports them with a relative path:

```svelte
import { FULL_POWER } from '../shared/cannon'
```

Imports like this are picked up by the `<Example>` component automatically and
included in the code explorer and the StackBlitz export. A few things to keep in
mind:

- Sharing keys off the **parent** directory of the step, so it only works for step
  directories nested one level down. An example at the top level of `examples/`
  has no shared directory to reach.
- Keep the `../shared/...` path as written. The prefix is what resolves the files
  against the step in the exported project, so it must not be shortened.
- Only files inside `shared/` are picked up this way, and only the ones a step
  imports (directly, or through another shared file). A relative import from
  anywhere else is not included.

## Placing an example in the docs

To place an example in the docs, navigate to the `.md` file and insert your example as follows:

```mdx
<Example path="path/to/example/directory" />
```
