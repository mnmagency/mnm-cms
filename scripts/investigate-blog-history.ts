/**
 * READ-ONLY investigation. Changes nothing.
 *
 * For the four older blog posts, prints every saved revision in Sanity's
 * history: when it was saved, by whom (user or API token), and which
 * language the body (`content`) was in at that moment. This shows exactly
 * when the English body was replaced by Arabic.
 *
 *   cd ~/mnm-cms
 *   npx sanity exec scripts/investigate-blog-history.ts --with-user-token
 */
/* eslint-disable no-console */

import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2024-01-01'})
const DATASET = client.config().dataset || 'production'

const IDS = [
  '17e97a33-1972-4cb1-b68c-cccf9beef46a', // why-most-websites-in-qatar-don-t-convert
  '23999508-e752-4d6e-92e7-46c77333ecfd', // the-rise-of-digital-marketing-agencies
  'a3baebc8-e541-45ac-bfbc-94a890a74c43', // social-media-strategies-that-truly-convert
  'cda18c4a-4b57-40cb-be76-a0c860229bd8', // the-importance-of-seo-for-businesses-in-2026
]

type Tx = {id: string; timestamp: string; author?: string; mutations?: unknown[]}

function lang(content: unknown): string {
  if (content == null) return 'empty'
  if (typeof content === 'string') return `plain text (${detect(content)})`
  if (!Array.isArray(content)) return `object {${Object.keys(content as object).join(',')}}`
  const t = (content as Array<{children?: Array<{text?: string}>}>)
    .map((b) => (b.children || []).map((c) => c.text || '').join('')).join(' ')
  return `rich text (${detect(t)})`
}
function detect(s: string) {
  const ar = (s.match(/[؀-ۿ]/g) || []).length
  const en = (s.match(/[A-Za-z]/g) || []).length
  if (!ar && !en) return 'no text'
  return ar > en ? 'ARABIC' : 'ENGLISH'
}

const names = new Map<string, string>()
async function who(id?: string) {
  if (!id) return 'unknown'
  if (names.has(id)) return names.get(id)!
  let n = id
  try {
    const u = await client.request<{displayName?: string; email?: string}>({url: `/users/${id}`})
    n = `${u.displayName || id}${u.email ? ` <${u.email}>` : ''}`
  } catch {
    n = `${id} (API token or robot)`
  }
  names.set(id, n)
  return n
}

async function run() {
  for (const id of IDS) {
    const doc = await client.fetch<{slug?: string; _createdAt?: string} | null>(
      `*[_id == $id][0]{"slug": slug.current, _createdAt}`, {id})
    console.log(`\n══ ${doc?.slug || id}  (created ${doc?._createdAt})`)
    let txs: Tx[] = []
    try {
      const raw = await client.request<string | Tx | Tx[]>({
        url: `/data/history/${DATASET}/transactions/${id}?excludeContent=true&limit=500`,
      })
      txs = typeof raw === 'string'
        ? raw.split('\n').filter(Boolean).map((l) => JSON.parse(l))
        : Array.isArray(raw) ? raw : [raw]
    } catch (e) {
      console.log(`  ! could not read history: ${(e as Error).message}`)
      continue
    }
    console.log(`  ${txs.length} saved revisions in history`)
    let prev = ''
    for (const tx of txs) {
      let state = '?'
      try {
        const res = await client.request<{documents?: Array<{content?: unknown}>}>({
          url: `/data/history/${DATASET}/documents/${id}?revision=${tx.id}`,
        })
        state = lang(res.documents?.[0]?.content)
      } catch (e) {
        state = `unreadable (${(e as Error).message.slice(0, 60)})`
      }
      const flag = prev && state !== prev ? '   <── body changed here' : ''
      console.log(`  ${tx.timestamp}  ${state.padEnd(24)} by ${await who(tx.author)}${flag}`)
      prev = state
    }
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
