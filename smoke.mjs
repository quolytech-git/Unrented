// Run only with the disposable local database described in HOSTINGER.md.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'

const url = 'http://127.0.0.1:18487/api.php?action='
let cookie = ''
async function request(action, data = {}, expected = 200) {
  const response = await fetch(url + action, {
    method: 'POST',
    headers: { Cookie: cookie, 'Content-Type': 'application/json', 'X-Unrented': '1' },
    body: JSON.stringify(data),
  })
  if (response.headers.has('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0]
  const result = await response.json()
  assert.equal(response.status, expected, action + ' ' + (result.error || ''))
  return result
}

const handle = 'test-' + randomUUID()
const email = handle + '@example.org'
const password = randomUUID()
assert.equal((await fetch(url + 'catalog', { method: 'POST' })).status, 403)
const { tools, submissions, builders, activityLog } = await request('catalog')
assert.ok(tools.length)
assert.deepEqual(submissions, [])
assert.deepEqual(activityLog, [])
assert.ok(builders.every(b => !('payout' in b)))
const { slug, upvotes } = tools[0]
await request('vote', { slug, voted: true }, 401)
await request('signup', { name: 'Test', handle, email, password, admin: true })
assert.equal((await request('session')).user.admin, 0)
for (const action of ['delete','update','create','reset','approve','reject','record','verify'])
  await request(action, {}, 403)
for (const voted of [true,true,false]) {
  const result = await request('vote', { slug, voted })
  assert.equal(result.tools[0].upvotes, upvotes + Number(voted))
}
await request('logout')
assert.equal((await request('session')).user, null)
await request('login', { email, password: randomUUID() }, 401)
assert.equal((await request('login', { email, password })).user.handle, handle)
await request('support', { selectedApp: 'Website', details: 'Local test' })
await request('subscribe', { email, topic: 'DEV & AI' })
await request('contact', { name: 'Test', email, mode: 'submit', repoUrl: 'invalid', replacesApp: 'CRM' }, 422)
await request('apply', { ...tools[0], githubUrl: 'invalid' }, 422)
await request('logout')
console.log('Local API smoke checks passed')
