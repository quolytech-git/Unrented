import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const source = resolve(process.env.UNRENTED_API_DIR || '../Unrented-api', 'public')
const files = [
  'api.php', 'catalog.php', 'database.php', 'feeds.php', 'github.php',
  'google.php', 'inbox.php', 'submissions.php', 'llms.txt',
]
for (const name of files) {
  if (!existsSync(resolve(source, name))) throw new Error('Missing API file ' + resolve(source, name))
}
for (const name of files) copyFileSync(resolve(source, name), resolve('dist', name))
console.log('Packaged Hostinger API from ' + source)
