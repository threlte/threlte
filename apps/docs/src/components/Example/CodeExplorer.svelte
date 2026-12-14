<script lang="ts">
  import DirectoryComponent from './Directory.svelte'
  import type { Directory } from './types'

  interface Props {
    filePaths: string[]
  }

  let { filePaths }: Props = $props()

  const tree: Directory['files'] = []

  filePaths.forEach((path) => {
    // Files that steps share live one level up, so their path starts with `../`.
    // The prefix has to stay in `path` — it is what file selection and the
    // StackBlitz export resolve against — but it should not be shown as a
    // directory literally named `..`.
    const parts = (path.startsWith('../') ? path.slice(3) : path).split('/')

    if (parts.length === 1) {
      // this is a file in the root dir
      if (!parts[0]) {
        return
      }
      tree.push({
        name: parts[0],
        type: 'file',
        path: path
      })
    } else {
      // this is a file in a subdirectory
      const directories = parts.slice(0, -1)
      let currentDir = tree
      directories.forEach((directory) => {
        const existingDir = currentDir.find((item) => item.name === directory)
        if (existingDir && existingDir.type === 'directory') {
          currentDir = existingDir.files
        } else {
          const newDir: Directory = {
            name: directory,
            type: 'directory',
            files: []
          }
          currentDir.push(newDir)
          currentDir = newDir.files
        }
      })
      const fileName = parts[parts.length - 1]
      if (!fileName) {
        return
      }
      // insert file in directory
      currentDir.push({
        name: fileName,
        type: 'file',
        path: path
      })
    }
  })
</script>

<div
  class="scrollbar-hide overflow-y-auto border-b border-white/20 px-4 py-3 text-sm max-md:shrink-0 md:border-r md:border-b-0"
>
  <DirectoryComponent
    showDirectoryName={false}
    directory={{
      name: 'src',
      type: 'directory',
      files: tree
    }}
  />
</div>
