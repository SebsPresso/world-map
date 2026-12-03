import { copyFile, mkdir, readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Markdown links to source JSON do not emit those files in the static build.
// Publish curated research indexes only; raw sources and temporary media stay out.
export async function copyBrandResearchIndexes({ srcDir, outDir }) {
  const relativeRoot = 'meta/brand-vi-research'
  const root = join(srcDir, relativeRoot)
  for (const directory of await readdir(root, { withFileTypes: true })) {
    if (!directory.isDirectory() || !directory.name.endsWith('.assets')) continue
    for (const file of await readdir(join(root, directory.name), { withFileTypes: true })) {
      if (!file.isFile() || !file.name.endsWith('.json')) continue
      const source = join(root, directory.name, file.name)
      JSON.parse(await readFile(source, 'utf8'))
      const destination = join(outDir, relativeRoot, directory.name)
      await mkdir(destination, { recursive: true })
      await copyFile(source, join(destination, file.name))
    }
  }
}
