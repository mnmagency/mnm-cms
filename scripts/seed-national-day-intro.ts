/**
 * Qatar National Day intro (18 December).
 *
 * Turns on the full-screen celebration intro (waving Qatari flags and
 * fireworks, 20 seconds, skippable) from 16 to 20 December 2026, Qatar time.
 * It shows once per visit and never on ad landing pages.
 *
 *   cd ~/mnm-cms
 *   npx sanity exec scripts/seed-national-day-intro.ts --with-user-token
 *
 * To switch it off early: Studio → Navigation → Celebration Intro → Enabled? off.
 * Safe to re-run.
 */
/* eslint-disable no-console */

import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2024-01-01'})
const LS = (en: string, ar: string) => ({_type: 'localeString', en, ar})

const INTRO = {
  enabled: true,
  startDate: '2026-12-16',
  endDate: '2026-12-20',
  durationSeconds: 20,
  eyebrow: LS('18 December 2026', '١٨ ديسمبر ٢٠٢٦'),
  title: LS('QATAR NATIONAL DAY', 'اليوم الوطني لدولة قطر'),
  message: LS(
    'Celebrating Qatar with pride, from all of us at M&M Marketing.',
    'نحتفل بقطر بكل فخر، من فريق M&M للتسويق.',
  ),
  skipLabel: LS('Skip', 'تخطي'),
}

async function run() {
  if (/[—–]/.test(JSON.stringify(INTRO))) throw new Error('Long dash in copy')
  const id = await client.fetch<string | null>(`*[_type == "navigation" && !(_id in path("drafts.**"))][0]._id`)
  if (!id) throw new Error('Navigation document not found')
  await client.patch(id).set({celebrationIntro: INTRO}).commit()
  console.log(`✓ National Day intro on: ${INTRO.startDate} to ${INTRO.endDate} (Qatar time), ${INTRO.durationSeconds}s`)
  console.log('  Live within about a minute once the site code is pushed.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
