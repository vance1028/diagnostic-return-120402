import { readFile } from 'node:fs/promises'

const source = process.argv[2] ?? new URL('../data/returns.json', import.meta.url)
const records = JSON.parse(await readFile(source, 'utf8'))

for (const [section, content] of Object.entries(records)) {
  if (Array.isArray(content)) console.log(`${section} ${content.length} 条`)
}
