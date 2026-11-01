/**
 * Restore the English body of four older blog posts.
 *
 * In May, translate-everything.ts translated these bodies in place and
 * wrote the Arabic over the English. The Arabic now lives in `contentAr`
 * (fix-blog-languages.ts). This script writes the English back into
 * `content`, following the original structure, with proper headings.
 *
 * Only `content` is touched. Titles, excerpts, Arabic and images stay.
 *
 *   cd ~/mnm-cms
 *   npx sanity exec scripts/restore-blog-english.ts --with-user-token
 */
/* eslint-disable no-console */

import {randomUUID} from 'node:crypto'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2024-01-01'})
const SITE = 'https://mnmagency.com'
const key = () => randomUUID().replace(/-/g, '').slice(0, 12)

// "## " h2, "### " h3, "- " bullet, "1. " numbered, **bold**, [text](url)
function spans(text: string) {
  const markDefs: Array<{_key: string; _type: 'link'; href: string}> = []
  const children: Array<{_type: 'span'; _key: string; text: string; marks: string[]}> = []
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  const push = (t: string, marks: string[] = []) => t && children.push({_type: 'span', _key: key(), text: t, marks})
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index))
    if (m[1]) push(m[1], ['strong'])
    else {
      const k = key()
      markDefs.push({_key: k, _type: 'link', href: m[3].startsWith('/') ? SITE + m[3] : m[3]})
      push(m[2], [k])
    }
    last = re.lastIndex
  }
  push(text.slice(last))
  return {markDefs, children}
}

function toPortable(md: string) {
  return md.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((line) => {
    let style = 'normal'
    let listItem: string | undefined
    let text = line
    if (line.startsWith('### ')) { style = 'h3'; text = line.slice(4) }
    else if (line.startsWith('## ')) { style = 'h2'; text = line.slice(3) }
    else if (line.startsWith('- ')) { listItem = 'bullet'; text = line.slice(2) }
    else if (/^\d+\. /.test(line)) { listItem = 'number'; text = line.replace(/^\d+\. /, '') }
    return {_type: 'block', _key: key(), style, ...(listItem ? {listItem, level: 1} : {}), ...spans(text)}
  })
}

const POSTS: Record<string, string> = {
  // ─── Why Most Websites in Qatar Don't Convert ───────────────────────
  '17e97a33-1972-4cb1-b68c-cccf9beef46a': `
Most businesses in Qatar now know they need a website. But very few treat their website as a revenue system.

That is why so many websites look polished yet still fail to bring in leads, enquiries, bookings or sales.

The cause is rarely one thing. It is usually a mix of weak positioning, unclear messaging, a poor user journey, slow performance and no conversion structure.

A beautiful website without a clear path to conversion is just a digital brochure.

## Problem 1: The website starts with the company, not the customer

Many websites talk about who they are, how long they have been around and what services they offer. But they never quickly answer the visitor's real question:

**"Is this the right company for me?"**

A strong website makes that answer clear within seconds.

## Problem 2: Weak messaging

Many websites use generic lines like "best quality service" or "trusted solutions". These phrases do not build trust, because every competitor says the same thing.

Instead, a website should make clear:

- Who the service is for
- What problem it solves
- What result the customer can expect
- Why this company is the safest choice

## Problem 3: No proof

In Qatar, trust matters a great deal. Visitors want to see clients, results, case studies, testimonials, certifications and real examples of work.

If a website shows no proof, the visitor has to take a risk. Most people will not.

## Problem 4: Weak structure

Many websites have pages, but no journey. A good website guides the visitor from interest to understanding, and from trust to action.

That means every page needs a clear purpose:

- Attract the right visitor
- Explain the offer
- Remove doubt
- Show proof
- Push towards a clear next step

## Problem 5: Speed and the mobile experience

Many people in Qatar browse on their phones. If a website is slow, cluttered or hard to read on a phone, the visitor leaves before the business ever gets a chance.

A high-converting website is fast, clear and simple on every device.

## Problem 6: No tracking

Without analytics, call tracking, form tracking and conversion measurement, a business cannot know what is working.

A website should not just look professional. It should help the business understand how people use it, and improve over time.

## How we approach it at M&M

At M&M Marketing, we believe a website should be built as a sales asset.

That means strategy before design, structure before decoration, and conversion before complexity.

A website that converts does not happen by accident. It is planned around the customer, built on trust and improved with data. See how we do it on our [web development page](/services/web-development).

For businesses in Qatar that want real growth, the question is not simply:

**"Do we need a better website?"**

The real question is:

**"Is our website helping us make money, or are we quietly losing opportunities every day?"**
`,

  // ─── The Rise of Digital Marketing Agencies in Qatar ────────────────
  '23999508-e752-4d6e-92e7-46c77333ecfd': `
Marketing in Qatar has changed a great deal in recent years. The digital revolution has brought a wave of innovation, and digital marketing agencies are leading that change. This article looks at what is behind their rise and how they are shaping a new era of marketing in Qatar.

## Understanding Qatar's digital shift

As businesses recognise the importance of digital platforms, Qatar is moving from traditional marketing to online marketing. This change is driven largely by very high internet use and a tech-savvy population. With almost every household in Qatar now online, digital channels have become essential for reaching audiences.

Smartphones and social media have also made a strong digital presence essential for success. Businesses across every industry are investing in digital strategies to reach people online. For example, [SEO](/services/seo) can make a business far more visible in a crowded digital space.

Consumer expectations are changing too. People want content that is personal and engaging. To meet that demand, businesses use data analytics and digital marketing tools that help them keep up with what modern customers need.

## What makes Qatari agencies different?

Digital marketing agencies in Qatar have a unique advantage. They understand the local market, its cultural nuances and how consumers behave, which lets them create campaigns that resonate. By combining traditional insight with modern digital strategy, these agencies respect cultural values while using the latest tools.

In a globalised world, agencies in Qatar have developed blended strategies that appeal to both local and international audiences. For example, they pair local influencers with global content trends, creating a balance that speaks to a diverse audience.

## Innovative strategies that drive success

Qatari agencies build strategy-led campaigns using data analytics, social media and tailored content. Technology plays a major role, letting agencies target audiences precisely and measure performance.

Artificial intelligence, for example, improves personalisation and automates repetitive tasks. That frees marketers to focus on the strategic decisions that keep them ahead of competitors.

Agencies also use storytelling and immersive technologies such as augmented reality and virtual reality. These tools create memorable experiences that help brands connect with customers on a deeper level.

## Challenges and opportunities in the industry

Despite the potential, digital marketing agencies in Qatar face challenges such as gaps in digital skills and regulatory limits. But these challenges also create opportunities. With supportive government policy, agencies can overcome these obstacles and drive growth.

Qatar's government encourages innovation and entrepreneurship in the digital space. These policies help agencies lead digital transformation, not just to survive, but as a proactive strategy.

## The role of government and policy

Qatar's government is creating a supportive environment for digital marketing. Incentives and support programmes encourage agencies to explore new solutions. These frameworks simplify processes and attract foreign investment, bringing global insight to local agencies, which they then adapt to the specific needs of the Qatari market.
`,

  // ─── How M&M Builds Social Media Strategies That Convert ────────────
  'a3baebc8-e541-45ac-bfbc-94a890a74c43': `
For brands in Qatar, the right social media marketing agency can be the difference between being seen and being remembered.

At M&M Marketing, we go beyond posting and promotion. We build strategies that connect, engage and, ultimately, convert.

## Why do businesses in Qatar need a strategic approach to social media?

Many brands make the mistake of treating social media as an afterthought. They post irregularly, chase trends and expect instant results. But without a clear strategy, even the most visually stunning posts get lost in the feed.

This is where M&M stands apart from other marketing agencies in Qatar. We do not just create content, we build digital ecosystems. Every post, video and campaign we create fits into a bigger picture that supports your brand's goals.

## Understanding your audience: the foundation of our strategy

Every successful campaign starts with understanding who you are talking to. Our team begins every project with detailed audience research:

- **Demographics:** age, location, gender and income.
- **Interests:** what your audience engages with online.
- **Pain points:** the problems your product or service can solve.

Using advanced analytics and AI-driven insight, M&M identifies your core customer segments. This lets us design campaigns that speak directly to them, not to everyone.

When your audience feels understood, engagement happens naturally, and conversions follow.

## Crafting a clear brand voice and visual identity

Before we publish a single piece of content, we define your brand's personality. Is your voice playful or professional? Do you want to inspire, educate or entertain?

As one of Qatar's leading social media marketing agencies, M&M makes sure your visual and verbal identity stays consistent on every platform. Our creative team designs templates, tone guidelines and storytelling frameworks so your audience recognises your brand instantly, wherever they see it.

## Platform-specific strategy: not every channel works the same way

Social media is not one size fits all. What works on Instagram may fail on LinkedIn or TikTok. M&M's strategy team builds a unique plan for each platform:

- **Instagram:** visual storytelling, Reels and influencer collaborations.
- **Facebook:** community engagement and local awareness campaigns.
- **LinkedIn:** B2B thought leadership and employer branding.
- **TikTok:** short, trend-led videos.
- **X (Twitter):** real-time engagement and amplifying your brand's voice.

This multi-platform approach gives your business the most reach and relevance wherever your audience spends its time.

## Paid campaigns with precise targeting

Organic reach matters, but paid advertising amplifies results. M&M designs data-driven ad campaigns built for the best possible return on investment.

We use tools such as Meta Ads Manager, TikTok Ads and Google Analytics to reach the right people, at the right time, with the right message.

Our paid media team constantly tests ad formats, creative and audience segments to find what converts best. This is not guesswork. It is optimisation driven by real-time data.

## Tracking and improving performance

At M&M, every campaign comes with detailed performance analysis. We track engagement rates, clicks, conversions and cost per lead.

Our reporting dashboard helps clients see how each platform is performing. That transparency lets us adapt and improve strategies continuously.

Unlike many marketing agencies in Qatar, we do not stop once a campaign launches. That is where the learning begins.

## The human touch behind the strategy

Even in an AI-driven marketing landscape, human creativity cannot be replaced. Our strategists, designers and copywriters work closely together to make sure your campaigns feel personal and authentic.

We blend analytical precision with creative storytelling, the balance that defines M&M's approach to [social media marketing](/services/social-media).

## Why choose M&M Marketing?

- Full-service expertise, from social strategy to ad management.
- A proven track record with local and global brands.
- A deep understanding of Qatar's digital market.
- Transparent reporting and measurable return on investment.

As one of Qatar's trusted social media marketing agencies, M&M makes sure every brand we work with grows its audience, improves engagement and turns traffic into real business results.

## Social media that converts is strategic, not accidental

Success on social media is not luck. It is the result of research, strategy and consistent execution. M&M brings all three together to help businesses in Qatar achieve real, measurable results.

Whether you are a startup looking to be seen or a brand ready to scale, M&M can build a social media strategy that delivers real conversions.

## Ready to grow your brand online?

Let's build your next winning campaign together. [Get in touch with M&M Marketing](/contact), Qatar's trusted partner for social media success.
`,

  // ─── The Importance of SEO for Businesses in 2026 ───────────────────
  'cda18c4a-4b57-40cb-be76-a0c860229bd8': `
In today's digital-first world, your customers search before they buy. Whether it is a product, a service or a brand, Google is where they start.

And if your business does not show up, your competitors will.

SEO is no longer just a marketing tactic. It is a core growth strategy that decides your visibility, your credibility and your revenue potential.

## What is SEO?

SEO (search engine optimisation) is the process of improving how visible your website is on search engines like Google.

It makes sure your business appears when potential customers search for:

- Your services
- Your products
- Keywords in your industry
- Solutions to their problems

SEO combines:

- Keyword strategy
- Content creation
- Technical optimisation
- Building authority (backlinks)

Search engines put relevant, high-quality content first, which means businesses need to keep improving to stay competitive.

## Why is SEO essential for every business?

### 1. Your customers are already searching

Most online journeys start with a search engine. If your business is not visible on Google, you are missing most of your potential customers.

### 2. SEO brings high-quality traffic

Unlike ads, SEO brings traffic with intent: people who are actively looking for what you offer. Organic search is one of the biggest sources of website traffic for most businesses.

These are not random visitors. They are buyers, decision makers and customers ready to convert.

### 3. It builds trust and credibility

People trust Google. So when your business ranks on the first page, it automatically gains:

- Authority
- Credibility
- Brand trust

SEO helps position your company as a leader in your field, which supports long-term customer relationships.

### 4. Long-term growth and return on investment

Unlike paid ads, which stop when the budget runs out, SEO is a long-term investment. Once you rank:

- You get a steady flow of traffic
- You rely less on ads
- You become more profitable

SEO delivers sustainable growth that compounds over time.

### 5. SEO gives you a competitive edge

When your competitors invest in SEO and you do not, they win your customers.

SEO puts your business in front of competitors in search results, which increases your chances of winning the sale.

### 6. It increases sales and revenue

SEO does not just bring traffic, it brings revenue. By targeting the right keywords and optimising your website:

- You attract qualified leads
- You improve conversion rates
- You increase sales

Businesses that do SEO well see a direct effect on revenue growth.

### 7. It supports AI and the future of search (LLMO / GEO)

SEO today is not only about Google. It is also about being visible across:

- AI platforms
- ChatGPT and other generative engines
- Voice search

Strong SEO helps your brand get mentioned, recommended and cited in AI-generated answers. This is where LLMO (large language model optimisation) becomes the next step in SEO.

## The key benefits of SEO for businesses

Here is what businesses gain when SEO is done properly:

- More visibility online
- More website traffic
- Better lead generation
- Stronger brand positioning
- Measurable performance and analytics
- Lower customer acquisition cost
- A long-term marketing asset

SEO also gives you clear data, so you can track performance and return on investment accurately.

## Why is SEO essential in the Qatar market?

In Qatar, digital behaviour is changing fast:

- Very high mobile use
- Heavy reliance on Google
- Fast-growing e-commerce

The businesses that invest in SEO today will lead tomorrow, especially in industries such as:

- Automotive
- Real estate
- Education
- Healthcare
- Retail

SEO makes sure you reach customers in Qatar at the exact moment they search. If you want to rank in both languages, read our guide to [Arabic and English SEO in Qatar](/blog/arabic-and-english-seo-in-qatar).

## Why work with an SEO agency?

SEO is not simple. It takes:

- Strategy
- Technical expertise
- Continuous optimisation
- Data analysis

Working with an experienced agency like M&M Marketing lets you:

- Save time
- Avoid costly mistakes
- Get results faster
- Focus on your core business

An SEO agency brings the tools, experience and proven frameworks to grow your business efficiently. Here is [how to choose an SEO company in Qatar](/blog/how-to-choose-an-seo-company-in-qatar).

## Final thoughts

SEO is no longer optional. It is the foundation of digital success.

If your business is not investing in SEO, you are losing visibility, traffic and revenue.

The good news? SEO is one of the highest-return strategies you can put in place today.

## Ready to grow your business with SEO?

At M&M Marketing, we do not just optimise websites. We build revenue-focused SEO strategies.

[Get your tailored SEO strategy today](/services/seo) and start ranking, attracting and converting.
`,
}

async function run() {
  for (const [id, md] of Object.entries(POSTS)) {
    if (/[—–]/.test(md)) throw new Error(`Long dash in ${id}`)
    if (/[؀-ۿ]/.test(md)) throw new Error(`Arabic text in English body ${id}`)
  }
  for (const [id, md] of Object.entries(POSTS)) {
    const slug = await client.fetch<string | null>(`*[_id == $id][0].slug.current`, {id})
    if (!slug) { console.log(`✗ ${id} not found, skipped`); continue }
    await client.patch(id).set({content: toPortable(md)}).commit()
    console.log(`✓ English restored: /blog/${slug}`)
  }
  console.log('\nLive within about a minute.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
