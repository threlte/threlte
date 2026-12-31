import { transforms } from '@sveltejs/sv-utils'
import { defineAddon, defineAddonOptions } from 'sv'

// TODO: update caret versions when a package gets a new major release or otherwise appropriate
const threeVersion = '^0.187.0'
const typesThreeVersion = '^0.187.0'
const typesWebxrVersion = '^0.5.24'
const coreVersion = '^8.7.0'
const extrasVersion = '^9.25.1'
const rapierVersion = '^3.6.0'
const rapierCompatVersion = '^0.21.0'
const threlteTheatreVersion = '^3.2.3'
const theatreJsVersion = '^0.7.2'
const xrVersion = '^1.6.1'
const flexVersion = '^2.2.3'
const studioVersion = '^0.4.5'

const packages = [
  {
    id: 'extras',
    name: '@threlte/extras',
    version: extrasVersion,
    description: 'Components, helpers, hooks and more'
  },
  {
    id: 'rapier',
    name: '@threlte/rapier',
    version: rapierVersion,
    description: 'Physics engine',
    dependencies: [
      {
        name: '@dimforge/rapier3d-compat',
        version: rapierCompatVersion
      }
    ]
  },
  {
    id: 'theatre',
    name: '@threlte/theatre',
    version: threlteTheatreVersion,
    description: 'Animation library',
    dependencies: [
      { name: '@threlte/extras', version: extrasVersion },
      { name: '@theatre/core', version: theatreJsVersion },
      { name: '@theatre/studio', version: theatreJsVersion }
    ]
  },
  {
    id: 'xr',
    name: '@threlte/xr',
    version: xrVersion,
    description: 'VR and AR support'
  },
  {
    id: 'flex',
    name: '@threlte/flex',
    version: flexVersion,
    description: 'Flexbox for 3D'
  },
  {
    id: 'studio',
    name: '@threlte/studio',
    version: studioVersion,
    description: 'Visual editor',
    dependencies: [{ name: '@threlte/extras', version: extrasVersion }]
  }
]

const packagesById = new Map(packages.map((pkg) => [pkg.id, pkg]))

const addStudioVitePlugin = transforms.script(({ content, ast, js }) => {
  // `js.vite.addPlugin` doesn't dedupe, so skip if the add-on has already run
  if (content.includes('threlteStudio')) return false

  js.imports.addNamed(ast, {
    imports: ['threlteStudio'],
    from: '@threlte/studio/vite'
  })
  js.vite.addPlugin(ast, {
    code: 'threlteStudio()',
    mode: 'prepend'
  })
})

const options = defineAddonOptions()
  .add('types', {
    type: 'boolean',
    question: 'Add types for autocompletion and hints?',
    default: true
  })
  .add('packages', {
    type: 'multiselect',
    question:
      'Which Threlte packages would you like to add? (core and three.js are included by default)',
    options: packages.map((pkg) => ({
      value: pkg.id,
      label: pkg.name,
      hint: pkg.description
    })),
    default: [],
    required: false
  })
  .build()

export default defineAddon({
  id: 'threlte',
  shortDescription: '3D rendering framework',
  homepage: 'https://threlte.xyz',
  options,
  nextSteps: () => [
    'Just getting started? Follow the Your First Scene tutorial: https://threlte.xyz/docs/learn/getting-started/your-first-scene/',
    'Want to try WebGPU? Check out the WebGPU docs: https://threlte.xyz/docs/reference/core/webgpu/'
  ],
  run: ({ sv, options, file }) => {
    sv.dependency('three', threeVersion)
    if (options.types) {
      sv.devDependency('@types/three', typesThreeVersion)
    }
    sv.dependency('@threlte/core', coreVersion)

    const added = new Set(['three', '@threlte/core'])

    for (const pkgId of options.packages) {
      const pkg = packagesById.get(pkgId)
      if (!pkg) continue

      if (!added.has(pkg.name)) {
        sv.dependency(pkg.name, pkg.version)
        added.add(pkg.name)
      }

      for (const dep of pkg.dependencies ?? []) {
        if (added.has(dep.name)) continue
        sv.dependency(dep.name, dep.version)
        added.add(dep.name)
      }
    }

    if (options.packages.includes('xr') && options.types) {
      sv.devDependency('@types/webxr', typesWebxrVersion)
    }

    if (options.packages.includes('studio')) {
      sv.file(file.viteConfig, addStudioVitePlugin)
    }
  }
})
