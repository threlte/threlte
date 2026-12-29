import { transforms } from '@sveltejs/sv-utils'
import { defineAddon, defineAddonOptions } from 'sv'

// TODO: update caret versions when a package gets a new major release
// (and for 0.x packages like three, @theatre and studio, when a new minor is released)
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
    package: '@threlte/extras',
    version: extrasVersion,
    description: 'Components, helpers, hooks and more'
  },
  {
    id: 'rapier',
    package: '@threlte/rapier',
    version: rapierVersion,
    description: 'Physics engine',
    dependencies: [
      {
        package: '@dimforge/rapier3d-compat',
        version: rapierCompatVersion
      }
    ]
  },
  {
    id: 'theatre',
    package: '@threlte/theatre',
    version: threlteTheatreVersion,
    description: 'Animation library',
    dependencies: [
      { package: '@threlte/extras', version: extrasVersion },
      { package: '@theatre/core', version: theatreJsVersion },
      { package: '@theatre/studio', version: theatreJsVersion }
    ]
  },
  {
    id: 'xr',
    package: '@threlte/xr',
    version: xrVersion,
    description: 'VR and AR support'
  },
  {
    id: 'flex',
    package: '@threlte/flex',
    version: flexVersion,
    description: 'Flexbox for 3D'
  },
  {
    id: 'studio',
    package: '@threlte/studio',
    version: studioVersion,
    description: 'Visual editor',
    dependencies: [{ package: '@threlte/extras', version: extrasVersion }]
  }
]

const addStudioVitePlugin = transforms.script(({ content, ast, js }) => {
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
    options: packages.map((p) => ({
      value: p.id,
      label: p.package,
      hint: p.description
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
      const pkg = packages.find((p) => p.id === pkgId)
      if (!pkg) continue

      if (!added.has(pkg.package)) {
        sv.dependency(pkg.package, pkg.version)
        added.add(pkg.package)
      }

      for (const dep of pkg.dependencies ?? []) {
        if (added.has(dep.package)) continue
        sv.dependency(dep.package, dep.version)
        added.add(dep.package)
      }

      if (pkgId === 'xr' && options.types) {
        sv.devDependency('@types/webxr', typesWebxrVersion)
      }
    }

    if (options.packages.includes('studio')) {
      sv.file(file.viteConfig, addStudioVitePlugin)
    }
  }
})
