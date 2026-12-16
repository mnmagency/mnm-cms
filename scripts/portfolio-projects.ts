/**
 * Portfolio projects — the single list of websites seeded into Sanity as
 * `webProject` documents by scripts/seed-portfolio.ts.
 *
 * To add a site: copy a block, give it a unique `id` + `slug`, fill the
 * bilingual copy, and put a screenshot at seed-assets/portfolio/<slug>.jpg
 * (or .png/.webp). With no local image, the seed script uses the live site's
 * og:image. After seeding, everything stays editable in Studio → Web Project.
 */

type Loc = {en: string; ar: string}
const L = (en: string, ar: string): Loc => ({en, ar})

export type PortfolioProject = {
  id: string // Sanity _id suffix → webProject-<id>
  slug: string
  order: number
  title: Loc
  clientName: Loc
  websiteUrl?: string
  category: Loc
  projectType: Loc
  year?: string
  technologies?: string[]
  summary: Loc
  overview?: Loc
  challenge?: Loc
  solution?: Loc
  results?: Loc
  features?: Loc[]
  /** Reuse an image already in Sanity instead of uploading. */
  heroImageAssetId?: string
  clientLogoAssetId?: string
  /** slug of an existing caseStudy to link (avoids duplicating it). */
  relatedCaseStudySlug?: string
  seo?: {metaTitle: Loc; metaDescription: Loc}
  /** Show on the Web Development service page. */
  showOnWebDevPage?: boolean
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // ── HEC Mannai ────────────────────────────────────────────────────────────
  {
    id: 'hec-mannai',
    slug: 'hec-mannai',
    order: 10,
    title: L('Mannai Heavy Equipment & Commercial Vehicles', 'مناعي للمعدات الثقيلة والمركبات التجارية'),
    clientName: L('Mannai HEC', 'مناعي HEC'),
    websiteUrl: 'https://hecv.mannai.sa',
    category: L('Heavy Equipment', 'المعدات الثقيلة'),
    projectType: L('Corporate website on a headless CMS', 'موقع مؤسسي على نظام إدارة محتوى Headless'),
    technologies: ['Next.js', 'Headless CMS', 'Medusa.js', 'Node.js', 'Tailwind CSS'],
    summary: L(
      'A fast corporate website for Mannai’s heavy equipment and commercial vehicles division in Saudi Arabia, fully editable by their own team.',
      'موقع مؤسسي سريع لقسم المعدات الثقيلة والمركبات التجارية لدى مناعي في المملكة العربية السعودية، يعدّله فريقهم بالكامل.',
    ),
    overview: L(
      'Mannai Heavy Equipment and Commercial Vehicles (HECV) needed a modern home for its brands, products and services in the Saudi market. We designed and built a headless website where their team manages every page, product and image themselves, with no developer needed for everyday updates.',
      'احتاجت مناعي للمعدات الثقيلة والمركبات التجارية إلى منصة حديثة لعلاماتها التجارية ومنتجاتها وخدماتها في السوق السعودي. صممنا وبنينا موقعاً بتقنية Headless يدير فيه فريقهم كل صفحة ومنتج وصورة بأنفسهم، دون الحاجة إلى مطوّر للتحديثات اليومية.',
    ),
    solution: L(
      'A Next.js website powered by a headless CMS, with a Medusa.js commerce engine ready for online sales. Sixteen content types drive sixteen pages, so nothing on the site is hard-coded. Our team also produced the hero video and motion graphics.',
      'موقع Next.js يعمل بنظام إدارة محتوى Headless، مع محرك تجارة Medusa.js جاهز للبيع عبر الإنترنت. ستة عشر نوعاً من المحتوى تشغّل ستة عشر صفحة، فلا شيء في الموقع مكتوب يدوياً في الشيفرة. كما أنتج فريقنا الفيديو الرئيسي والرسوم المتحركة.',
    ),
    features: [
      L('Fully editable headless CMS', 'نظام إدارة محتوى Headless قابل للتعديل بالكامل'),
      L('Product and brand catalogue', 'كتالوج للمنتجات والعلامات التجارية'),
      L('Commerce engine ready for online sales', 'محرك تجارة جاهز للبيع عبر الإنترنت'),
      L('Custom hero video and motion graphics', 'فيديو رئيسي ورسوم متحركة مخصصة'),
      L('Lightweight WebP images for speed', 'صور WebP خفيفة لسرعة أعلى'),
      L('Arabic version planned', 'نسخة عربية مخطط لها'),
    ],
    seo: {
      metaTitle: L('Mannai HEC Website | Web Development by M&M', 'موقع مناعي HEC | تطوير المواقع من M&M'),
      metaDescription: L(
        'How M&M built a fast Next.js website on a headless CMS for Mannai Heavy Equipment and Commercial Vehicles in Saudi Arabia.',
        'كيف بنت M&M موقع Next.js سريعاً على نظام إدارة محتوى Headless لمناعي للمعدات الثقيلة والمركبات التجارية في السعودية.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── Denza Qatar (Z9 GT, B5 and B8 configurators; linked to its case study) ─
  {
    id: 'denza-qatar',
    slug: 'denza-qatar',
    order: 20,
    title: L('Denza Qatar', 'دينزا قطر'),
    clientName: L('Denza Qatar by Mannai', 'دينزا قطر من مناعي'),
    websiteUrl: 'https://www.denzaqatar.com',
    category: L('Automotive', 'السيارات'),
    projectType: L('Brand website with car configurators', 'موقع علامة تجارية مع أدوات تكوين السيارات'),
    technologies: ['Next.js', 'Headless CMS', 'Node.js', 'Three.js', 'Tailwind CSS'],
    summary: L(
      'The official DENZA website in Qatar, with interactive configurators for the B5, the B8 and the flagship Z9 GT.',
      'الموقع الرسمي لعلامة دينزا في قطر، مع أدوات تكوين تفاعلية لطرازات B5 وB8 والطراز الأبرز Z9 GT.',
    ),
    overview: L(
      'DENZA is BYD’s premium car brand, brought to Qatar by Mannai. They needed a website that feels as premium as the cars and turns interest into test drives. We designed and built a bilingual site in English and Arabic where visitors can explore every model, build their own car and book a test drive in a few clicks.',
      'دينزا هي العلامة الفاخرة لسيارات BYD، وقد قدّمتها مناعي إلى قطر. احتاجوا إلى موقع يليق بفخامة السيارات ويحوّل الاهتمام إلى حجوزات تجربة قيادة. صممنا وبنينا موقعاً ثنائي اللغة بالعربية والإنجليزية يستكشف فيه الزائر كل طراز، ويصمم سيارته بنفسه، ويحجز تجربة قيادة بنقرات قليلة.',
    ),
    solution: L(
      `A fast Next.js website on a headless CMS, with Node.js handling forms and leads.

The Z9 GT configurator is the centrepiece. Buyers choose the drive (fully electric or plug-in hybrid), the paintwork and the interior, explore the car in a self-hosted 360° 3D view, then download a branded bilingual PDF of their build or send it straight to the sales team.

The B5 and B8 pages have their own configurators with a 360° exterior view, a 720° interior view and wheel options. Every lead, from test drive requests to saved configurations, is stored in the CMS, emailed to the sales team and passed to the dealer’s Dynamics 365 CRM.`,
      `موقع Next.js سريع على نظام إدارة محتوى Headless، مع Node.js لمعالجة النماذج والطلبات.

أداة تكوين Z9 GT هي محور الموقع. يختار المشتري نوع الدفع (كهربائي بالكامل أو هجين قابل للشحن)، ولون الطلاء، والتصميم الداخلي، ثم يستكشف السيارة بعرض ثلاثي الأبعاد بزاوية 360°، وبعدها يحمّل ملف PDF ثنائي اللغة يحمل هوية العلامة لمواصفات سيارته، أو يرسله مباشرة إلى فريق المبيعات.

ولصفحتي B5 وB8 أدوات تكوين خاصة بهما، مع عرض خارجي بزاوية 360° وعرض داخلي بزاوية 720° وخيارات للعجلات. وكل طلب، من حجوزات تجربة القيادة إلى التكوينات المحفوظة، يُحفظ في نظام إدارة المحتوى ويُرسل إلى فريق المبيعات بالبريد ويصل إلى نظام Dynamics 365 لدى الوكيل.`,
    ),
    features: [
      L('Z9 GT configurator: drive, paintwork and interior', 'أداة تكوين Z9 GT: نوع الدفع والطلاء والتصميم الداخلي'),
      L('Self-hosted 360° 3D viewer', 'عارض ثلاثي الأبعاد بزاوية 360° مستضاف على الموقع'),
      L('Branded bilingual PDF of each build', 'ملف PDF ثنائي اللغة بهوية العلامة لكل تكوين'),
      L('B5 and B8 configurators: 360° exterior, 720° interior, wheels', 'أدوات تكوين B5 وB8: عرض خارجي 360° وداخلي 720° والعجلات'),
      L('Leads sent to the CMS, sales inbox and Dynamics 365 CRM', 'طلبات تصل إلى نظام المحتوى وبريد المبيعات ونظام Dynamics 365'),
      L('Full English and Arabic with right-to-left layouts', 'العربية والإنجليزية بالكامل مع تصميم من اليمين إلى اليسار'),
    ],
    clientLogoAssetId: 'image-04549a44857bc6af573ed0605b62c3d6de591329-259x194-jpg',
    relatedCaseStudySlug: 'designing-and-developing-denza-qatar-website',
    seo: {
      metaTitle: L('Denza Qatar Website and Z9 GT Configurator | M&M', 'موقع دينزا قطر وأداة تكوين Z9 GT | M&M'),
      metaDescription: L(
        'How M&M built the Denza Qatar website with configurators for the Z9 GT, B5 and B8, a 360° 3D viewer, PDF builds and CRM-connected leads.',
        'كيف بنت M&M موقع دينزا قطر مع أدوات تكوين Z9 GT وB5 وB8 وعارض 360° وملفات PDF وطلبات مرتبطة بنظام CRM.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── BYD Qatar (Next.js) ─────────────────────────────────────────────────────
  {
    id: 'byd-qatar',
    slug: 'byd-qatar',
    order: 22,
    title: L('BYD Qatar', 'بي واي دي قطر'),
    clientName: L('BYD Qatar by Mannai', 'بي واي دي قطر من مناعي'),
    websiteUrl: 'https://www.bydqatar.com.qa',
    category: L('Automotive', 'السيارات'),
    projectType: L('Car brand website with range calculator', 'موقع علامة سيارات مع حاسبة المدى'),
    technologies: ['Next.js', 'React', 'Node.js'],
    summary: L(
      'The official BYD website in Qatar, presenting twelve electric and plug-in hybrid models with a range calculator, test drive and quote requests, and service booking.',
      'الموقع الرسمي لعلامة BYD في قطر، يعرض اثني عشر طرازاً كهربائياً وهجيناً قابلاً للشحن، مع حاسبة للمدى وطلبات تجربة القيادة وعروض الأسعار وحجز الصيانة.',
    ),
    overview: L(
      'BYD is one of the world’s largest makers of electric and hybrid cars, brought to Qatar by Mannai. Many buyers here are choosing their first electric or hybrid car, so the website had to do two jobs: show a large and growing range clearly, and answer the questions people ask before they buy, like how far an electric car really goes. We designed and built a fast bilingual site in English and Arabic that does both, and turns that interest into test drives, quotes and service visits.',
      'تُعد BYD من أكبر مصنّعي السيارات الكهربائية والهجينة في العالم، وقد قدّمتها مناعي إلى قطر. كثير من المشترين هنا يختارون أول سيارة كهربائية أو هجينة لهم، لذلك كان على الموقع أن يؤدي مهمتين: أن يعرض تشكيلة كبيرة ومتنامية بوضوح، وأن يجيب عن الأسئلة التي يطرحها الناس قبل الشراء، مثل المسافة الحقيقية التي تقطعها السيارة الكهربائية. صممنا وبنينا موقعاً سريعاً ثنائي اللغة بالعربية والإنجليزية يحقق الأمرين، ويحوّل هذا الاهتمام إلى تجارب قيادة وطلبات أسعار ومواعيد صيانة.',
    ),
    solution: L(
      `A fast Next.js website covering all twelve models, from the ATTO 3 and SEAL to the SHARK 6 pickup and the seven-seat ATTO 8.

Each model has its own page that opens with its headline figures (for the SEAL: 0 to 100 km/h in 3.8 seconds, up to 570 km of range and an 82.5 kWh battery), then walks through performance, exterior, interior, technology, charging, trims and full specifications, with a downloadable brochure.

For the electric models we built a range calculator. Visitors pick a version, set the outdoor temperature, switch the air conditioning on or off and choose their mix of city, suburb and expressway driving, and the estimated range updates as they go.

Test drive, quote and service booking forms know every model and trim, so each request reaches the Mannai team with the details they need. Technology pages explain the Blade Battery, Super DM hybrid and what a new energy vehicle is, and the whole site works in English and Arabic with right-to-left layouts.`,
      `موقع Next.js سريع يغطي الطرازات الاثني عشر كلها، من ATTO 3 وSEAL إلى شاحنة SHARK 6 وسيارة ATTO 8 بسبعة مقاعد.

لكل طراز صفحة خاصة تبدأ بأبرز أرقامه (في SEAL: من 0 إلى 100 كم/س في 3.8 ثانية، ومدى يصل إلى 570 كم، وبطارية بسعة 82.5 كيلوواط ساعة)، ثم تنتقل بين الأداء والتصميم الخارجي والداخلي والتكنولوجيا والشحن والفئات والمواصفات الكاملة، مع كتيّب قابل للتحميل.

وللطرازات الكهربائية بنينا حاسبة للمدى. يختار الزائر الفئة، ويحدد درجة الحرارة في الخارج، ويشغّل التكييف أو يطفئه، ويوزّع قيادته بين المدينة والضواحي والطرق السريعة، فيتحدّث المدى المتوقع مباشرة.

وتعرف نماذج تجربة القيادة وطلب السعر وحجز الصيانة كل طراز وفئة، فيصل كل طلب إلى فريق مناعي بالتفاصيل التي يحتاجها. وتشرح صفحات التكنولوجيا بطارية Blade وتقنية Super DM الهجينة ومعنى سيارات الطاقة الجديدة، ويعمل الموقع كاملاً بالعربية والإنجليزية مع تصميم من اليمين إلى اليسار.`,
    ),
    features: [
      L('Twelve electric and plug-in hybrid models', 'اثنا عشر طرازاً كهربائياً وهجيناً قابلاً للشحن'),
      L('Model pages with performance, trims, specs and brochure', 'صفحات طرازات مع الأداء والفئات والمواصفات والكتيّب'),
      L('Range calculator: version, temperature, AC and driving mix', 'حاسبة المدى: الفئة والحرارة والتكييف ونمط القيادة'),
      L('Test drive, quote and service booking by model and trim', 'حجز تجربة القيادة وطلب السعر والصيانة حسب الطراز والفئة'),
      L('Technology pages: Blade Battery, Super DM and more', 'صفحات التكنولوجيا: بطارية Blade وSuper DM وغيرها'),
      L('Offers, news, warranty and service pages', 'صفحات العروض والأخبار والضمان والصيانة'),
      L('Full English and Arabic with right-to-left layouts', 'العربية والإنجليزية بالكامل مع تصميم من اليمين إلى اليسار'),
    ],
    seo: {
      metaTitle: L('BYD Qatar Website and EV Range Calculator | M&M', 'موقع بي واي دي قطر وحاسبة المدى | M&M'),
      metaDescription: L(
        'How M&M built the BYD Qatar website on Next.js: twelve models, an EV range calculator, test drive, quote and service booking, in English and Arabic.',
        'كيف بنت M&M موقع بي واي دي قطر على Next.js: اثنا عشر طرازاً، وحاسبة مدى للسيارات الكهربائية، وحجز تجربة القيادة والأسعار والصيانة، بالعربية والإنجليزية.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── Yangwang Qatar (WordPress) ──────────────────────────────────────────────
  {
    id: 'yangwang-qatar',
    slug: 'yangwang-qatar',
    order: 25,
    title: L('Yangwang Qatar', 'يانغ وانغ قطر'),
    clientName: L('Yangwang Qatar by Mannai', 'يانغ وانغ قطر من مناعي'),
    websiteUrl: 'https://yangwangqatar.com',
    category: L('Automotive', 'السيارات'),
    projectType: L('Luxury car brand website', 'موقع علامة سيارات فاخرة'),
    technologies: ['WordPress', 'Bricks Builder', 'PHP'],
    summary: L(
      'The official YANGWANG website in Qatar, showcasing the U8 luxury SUV and the U9 Xtreme electric supercar.',
      'الموقع الرسمي لعلامة يانغ وانغ في قطر، يعرض سيارة U8 الرياضية الفاخرة وسيارة U9 Xtreme الكهربائية الخارقة.',
    ),
    overview: L(
      'YANGWANG is BYD’s ultra-luxury brand, brought to Qatar by Mannai. The cars are bold and the audience is demanding, so the website had to feel like a flagship showroom. We designed and built a bilingual site in English and Arabic where visitors can explore each model in detail and book a test drive or a service visit in a few clicks.',
      'يانغ وانغ هي العلامة الفاخرة جداً لسيارات BYD، وقد قدّمتها مناعي إلى قطر. السيارات جريئة والجمهور متطلّب، لذلك كان على الموقع أن يبدو كصالة عرض رئيسية. صممنا وبنينا موقعاً ثنائي اللغة بالعربية والإنجليزية يستكشف فيه الزائر كل طراز بالتفصيل، ويحجز تجربة قيادة أو موعد صيانة بنقرات قليلة.',
    ),
    solution: L(
      `For this launch WordPress was the right fit, so we built it on WordPress with a visual page builder. Mannai’s marketing team can update models, offers and news themselves without waiting on developers.

Each model gets a full story page. The U8 page opens with its headline numbers (880 kW, 1,280 Nm, 0 to 100 km/h in 3.6 seconds), then lets visitors switch paint colours and wheels, and moves through design, luxury and off-road power with cinematic video. The U9 Xtreme page tells the story of the fastest electric car on earth.

Around the models sit the pages that turn interest into business: test drive and service booking, ownership and warranty, extended protection plans, the showroom location and a media centre.`,
      `في هذا الإطلاق كان WordPress الخيار الأنسب، فبنينا الموقع عليه مع أداة تصميم صفحات مرئية، ليتمكن فريق التسويق في مناعي من تحديث الطرازات والعروض والأخبار بنفسه دون انتظار المطورين.

لكل طراز صفحة تروي قصته كاملة. تبدأ صفحة U8 بأرقامها الأبرز (880 كيلوواط، 1,280 نيوتن متر، ومن 0 إلى 100 كم/س في 3.6 ثانية)، ثم تتيح للزائر تبديل ألوان الطلاء والعجلات، وتنتقل بين التصميم والفخامة والقوة على الطرق الوعرة بمقاطع فيديو سينمائية. أما صفحة U9 Xtreme فتروي قصة أسرع سيارة كهربائية في العالم.

وحول الطرازات صفحات تحوّل الاهتمام إلى أعمال: حجز تجربة القيادة والصيانة، والملكية والضمان، وخطط الحماية الممتدة، وموقع صالة العرض، والمركز الإعلامي.`,
    ),
    features: [
      L('Model story pages for the U8 and U9 Xtreme', 'صفحات تروي قصة طرازي U8 وU9 Xtreme'),
      L('U8 colour and wheel selector', 'أداة اختيار اللون والعجلات لسيارة U8'),
      L('Animated performance figures and cinematic video', 'أرقام أداء متحركة ومقاطع فيديو سينمائية'),
      L('Test drive and service booking forms', 'نماذج حجز تجربة القيادة والصيانة'),
      L('Ownership, warranty and extended protection pages', 'صفحات الملكية والضمان والحماية الممتدة'),
      L('Full English and Arabic with right-to-left layouts', 'العربية والإنجليزية بالكامل مع تصميم من اليمين إلى اليسار'),
      L('Content the marketing team edits visually', 'محتوى يعدّله فريق التسويق بصرياً'),
    ],
    seo: {
      metaTitle: L('Yangwang Qatar Website on WordPress | M&M', 'موقع يانغ وانغ قطر على WordPress | M&M'),
      metaDescription: L(
        'How M&M built the Yangwang Qatar website on WordPress: U8 and U9 Xtreme model pages, colour selector, test drive booking and full Arabic.',
        'كيف بنت M&M موقع يانغ وانغ قطر على WordPress: صفحات طرازي U8 وU9 Xtreme، واختيار الألوان، وحجز تجربة القيادة، والعربية بالكامل.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── HYPTEC Qatar (Next.js, headless CMS) ───────────────────────────────────
  {
    id: 'hyptec-qatar',
    slug: 'hyptec-qatar',
    order: 26,
    title: L('HYPTEC Qatar', 'هايبتك قطر'),
    clientName: L('HYPTEC Qatar, Al Rabban Automotive Group', 'هايبتك قطر، مجموعة الربان للسيارات'),
    websiteUrl: 'https://www.hyptec.qa/en',
    category: L('Automotive', 'السيارات'),
    projectType: L('Luxury electric car launch website', 'موقع إطلاق سيارة كهربائية فاخرة'),
    technologies: ['Next.js', 'Headless CMS', 'Node.js'],
    summary: L(
      'The launch website for HYPTEC in Qatar, presenting the HYPTEC HT luxury electric SUV with cinematic video, a colour selector and test drive and service booking.',
      'موقع إطلاق علامة هايبتك في قطر، يقدّم سيارة HYPTEC HT الكهربائية الفاخرة بمقاطع فيديو سينمائية وأداة لاختيار الألوان وحجز تجربة القيادة والصيانة.',
    ),
    overview: L(
      'HYPTEC is a premium electric car brand, brought to Qatar by Future EV Motors, part of Al Rabban Automotive Group. Its first model here, the HYPTEC HT, is known for its gull-wing rear doors and a lounge-like cabin. The brand was new to Qatar, so the website had to introduce it with real impact and turn first impressions into test drives.',
      'هايبتك علامة سيارات كهربائية فاخرة، قدّمتها إلى قطر شركة Future EV Motors التابعة لمجموعة الربان للسيارات. ويتميّز أول طرازاتها هنا، HYPTEC HT، بأبواب خلفية على شكل أجنحة النورس ومقصورة تشبه الصالة الفاخرة. وبما أن العلامة جديدة في قطر، كان على الموقع أن يقدّمها بحضور قوي ويحوّل الانطباع الأول إلى تجارب قيادة.',
    ),
    solution: L(
      `A fast Next.js website on a headless CMS, designed as a single cinematic story for the HYPTEC HT.

It opens with a full-screen film of the car, then moves through the gull-wing doors (213 cm opening height), the exterior and interior in swipeable chapters, and the key figures: up to 520 km of WLTP range, 681 km in the city, 0 to 100 km/h in 5.8 seconds and a 3,088 mm wheelbase.

A colour selector lets visitors switch between paint colours and between exterior and interior views. Safety and battery sections explain the technology, and dedicated pages cover the full model, warranty, brochure downloads and the Al Rabban Automotive Group.

Test drive and service appointment forms send every request straight to the sales and service teams, and the whole site works in English and Arabic with right-to-left layouts.`,
      `موقع Next.js سريع على نظام إدارة محتوى Headless، مصمم كقصة سينمائية واحدة لسيارة HYPTEC HT.

يبدأ بفيلم للسيارة بملء الشاشة، ثم ينتقل إلى أبواب أجنحة النورس (بارتفاع فتح 213 سم)، والتصميم الخارجي والداخلي في فصول قابلة للتمرير، وأبرز الأرقام: مدى يصل إلى 520 كم وفق WLTP، و681 كم داخل المدينة، ومن 0 إلى 100 كم/س في 5.8 ثانية، وقاعدة عجلات بطول 3,088 مم.

وتتيح أداة الألوان للزائر التبديل بين ألوان الطلاء وبين العرض الخارجي والداخلي. وتشرح أقسام السلامة والبطارية التكنولوجيا، بينما تغطي صفحات مخصصة الطراز كاملاً والضمان وتحميل الكتيّبات ومجموعة الربان للسيارات.

وتُرسل نماذج حجز تجربة القيادة ومواعيد الصيانة كل طلب مباشرة إلى فريقي المبيعات والخدمة، ويعمل الموقع كاملاً بالعربية والإنجليزية مع تصميم من اليمين إلى اليسار.`,
    ),
    features: [
      L('Full-screen cinematic video hero', 'واجهة رئيسية بفيديو سينمائي بملء الشاشة'),
      L('Gull-wing doors, exterior and interior story chapters', 'فصول تعرض أبواب أجنحة النورس والتصميم الخارجي والداخلي'),
      L('Key figures: range, acceleration and wheelbase', 'أبرز الأرقام: المدى والتسارع وقاعدة العجلات'),
      L('Colour selector with exterior and interior views', 'أداة اختيار الألوان مع العرض الخارجي والداخلي'),
      L('Test drive and service appointment booking', 'حجز تجربة القيادة ومواعيد الصيانة'),
      L('Warranty, brochure downloads and group pages', 'صفحات الضمان وتحميل الكتيّبات والمجموعة'),
      L('Full English and Arabic with right-to-left layouts', 'العربية والإنجليزية بالكامل مع تصميم من اليمين إلى اليسار'),
    ],
    seo: {
      metaTitle: L('HYPTEC Qatar Electric Car Launch Website | M&M', 'موقع إطلاق هايبتك قطر | M&M'),
      metaDescription: L(
        'How M&M built the HYPTEC Qatar website on Next.js and a headless CMS: cinematic HYPTEC HT launch, colour selector, test drive booking and full Arabic.',
        'كيف بنت M&M موقع هايبتك قطر على Next.js ونظام إدارة محتوى Headless: إطلاق سينمائي لسيارة HYPTEC HT، واختيار الألوان، وحجز تجربة القيادة، والعربية بالكامل.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── Al Hattab Trading (Next.js, headless CMS, online store) ────────────────
  {
    id: 'al-hattab-trading',
    slug: 'al-hattab-trading',
    order: 27,
    title: L('Al Hattab Trading', 'الحطاب التجارية'),
    clientName: L('Al Hattab Trading, Al Hattab Holding', 'الحطاب التجارية، الحطاب القابضة'),
    websiteUrl: 'https://alhattabtrading.com',
    category: L('Building Materials & Retail', 'مواد البناء والتجزئة'),
    projectType: L('E-commerce website for interior finishes', 'متجر إلكتروني لتشطيبات الديكور الداخلي'),
    technologies: ['Next.js', 'Headless CMS', 'Node.js', 'E-commerce'],
    summary: L(
      'An online store and showroom website for Al Hattab Trading, Qatar’s one-stop destination for ceramic, sanitary ware, lighting, wood, marble and paint.',
      'متجر إلكتروني وموقع معارض للحطاب التجارية، وجهة قطر المتكاملة للسيراميك والأدوات الصحية والإضاءة والخشب والرخام والدهانات.',
    ),
    overview: L(
      'Al Hattab Trading supplies premium interior finishes across six divisions and is an authorised dealer for brands like GROHE, ABB, Saudi Ceramics and Jazeera Paints. Its customers range from homeowners choosing a single mixer to contractors fitting out stadiums and hotels. They needed one website that works as a real online store for everyday buyers, a quotation tool for projects, and a showcase for the brands, showrooms and landmark projects behind the name.',
      'تورّد الحطاب التجارية تشطيبات الديكور الداخلي الفاخرة عبر ستة أقسام، وهي وكيل معتمد لعلامات مثل GROHE وABB والسعودية للسيراميك ودهانات الجزيرة. ويتنوع عملاؤها من أصحاب المنازل الذين يختارون خلاطاً واحداً إلى المقاولين الذين ينفذون تشطيبات الملاعب والفنادق. واحتاجت إلى موقع واحد يعمل كمتجر إلكتروني حقيقي للمشترين اليوميين، وأداة لطلب عروض الأسعار للمشاريع، وواجهة تعرض العلامات والمعارض والمشاريع البارزة التي تقف خلف الاسم.',
    ),
    solution: L(
      `A fast Next.js online store on a headless CMS, built so the Al Hattab team manages products, prices, brands and projects themselves.

Shoppers browse by division and category, filter by brand, category and finish, and sort the results. The ceramic and porcelain division alone holds close to 600 products. Each product page shows the brand and dealer status, SKU, price per piece or per square metre, finish and use tags, downloads and full features, with add to cart, wishlist and free delivery above a set order value.

Larger buyers can request a quotation for a single item or a whole list, so the same site serves both retail and project sales. Around the store sit brand pages, the three showrooms with opening hours and directions, a projects gallery filtered by sector (from Khalifa International Stadium to hotels, healthcare and residential towers), a journal, and customer accounts. Everything works in English and Arabic with right-to-left layouts.`,
      `متجر إلكتروني سريع على Next.js ونظام إدارة محتوى Headless، مبني ليدير فريق الحطاب المنتجات والأسعار والعلامات والمشاريع بنفسه.

يتصفح المتسوق حسب القسم والفئة، ويصفّي النتائج حسب العلامة والفئة واللمسة النهائية، ويرتّبها. ويضم قسم السيراميك والبورسلين وحده قرابة 600 منتج. وتعرض صفحة كل منتج العلامة وصفة الوكيل المعتمد، ورمز المنتج، والسعر للقطعة أو للمتر المربع، ووسوم اللمسة والاستخدام، والملفات القابلة للتحميل، والمواصفات الكاملة، مع الإضافة إلى السلة والمفضلة والتوصيل المجاني فوق قيمة طلب محددة.

ويمكن للمشترين الكبار طلب عرض سعر لمنتج واحد أو لقائمة كاملة، فيخدم الموقع نفسه مبيعات التجزئة والمشاريع معاً. وحول المتجر صفحات العلامات التجارية، والمعارض الثلاثة مع مواعيد العمل والاتجاهات، ومعرض مشاريع مصنّف حسب القطاع (من استاد خليفة الدولي إلى الفنادق والمرافق الصحية والأبراج السكنية)، ومدونة، وحسابات العملاء. ويعمل كل ذلك بالعربية والإنجليزية مع تصميم من اليمين إلى اليسار.`,
    ),
    features: [
      L('Online store with cart, wishlist and customer accounts', 'متجر إلكتروني مع سلة ومفضلة وحسابات للعملاء'),
      L('Six divisions with filters by brand, category and finish', 'ستة أقسام مع تصفية حسب العلامة والفئة واللمسة النهائية'),
      L('Product pages with SKU, unit pricing, tags and downloads', 'صفحات منتجات مع الرمز وسعر الوحدة والوسوم والملفات'),
      L('Quotation requests for single items or project lists', 'طلب عروض أسعار لمنتج واحد أو لقوائم المشاريع'),
      L('Authorised brand pages and three showroom pages', 'صفحات العلامات المعتمدة وثلاث صفحات للمعارض'),
      L('Projects gallery filtered by sector', 'معرض مشاريع مصنّف حسب القطاع'),
      L('Full English and Arabic with right-to-left layouts', 'العربية والإنجليزية بالكامل مع تصميم من اليمين إلى اليسار'),
    ],
    seo: {
      metaTitle: L('Al Hattab Trading E-commerce Website | M&M', 'المتجر الإلكتروني للحطاب التجارية | M&M'),
      metaDescription: L(
        'How M&M built the Al Hattab Trading online store on Next.js and a headless CMS: six divisions, filters, quotations, showrooms and full Arabic.',
        'كيف بنت M&M المتجر الإلكتروني للحطاب التجارية على Next.js ونظام إدارة محتوى Headless: ستة أقسام وتصفية وعروض أسعار ومعارض وعربية كاملة.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── Mirage Property (WordPress) ─────────────────────────────────────────────
  {
    id: 'mirage-property',
    slug: 'mirage-property',
    order: 28,
    title: L('Mirage Property', 'ميراج للعقارات'),
    clientName: L('Mirage Property Qatar', 'ميراج للعقارات قطر'),
    websiteUrl: 'https://mirageproperty.com',
    category: L('Real Estate', 'العقارات'),
    projectType: L('Property portal with location search', 'بوابة عقارية مع البحث حسب الموقع'),
    technologies: ['WordPress', 'Houzez', 'Elementor', 'Google Maps API'],
    summary: L(
      'A property portal for homes and commercial spaces in Doha, Lusail and across Qatar, where tenants can search by what is nearby.',
      'بوابة عقارية للمنازل والمساحات التجارية في الدوحة ولوسيل وأنحاء قطر، يبحث فيها المستأجر حسب ما هو قريب منه.',
    ),
    overview: L(
      'Mirage Property rents, sells and manages apartments, villas, compounds and commercial spaces across Qatar. Tenants rarely search by listing alone. They want to know what is near the school, the metro or the office. We built a property portal that lets them search the way they actually think.',
      'تؤجر ميراج للعقارات وتبيع وتدير الشقق والفلل والمجمعات والمساحات التجارية في أنحاء قطر. ونادراً ما يبحث المستأجر عن العقار وحده، فهو يريد أن يعرف ما القريب من المدرسة أو المترو أو المكتب. لذلك بنينا بوابة عقارية تتيح له البحث بالطريقة التي يفكر بها فعلاً.',
    ),
    solution: L(
      `A WordPress property portal built on Houzez and Elementor, so the Mirage team can add listings, prices and photos themselves.

The standout feature is location search. Visitors can browse every listing on a map of Qatar, find properties near them, near schools or near metro stations, or pick a point such as their office and see what they can reach within a set travel time by bus, car or on foot.

Each listing has a full gallery, key specs, a virtual tour, a viewing request form and one-tap WhatsApp. Area pages for Lusail, The Pearl, West Bay, Al Waab, Al Wakrah and more help people explore by neighbourhood.`,
      `بوابة عقارية على WordPress مبنية بـ Houzez وElementor، ليضيف فريق ميراج العقارات والأسعار والصور بنفسه.

أبرز ما فيها هو البحث حسب الموقع. يستطيع الزائر تصفح كل العقارات على خريطة قطر، أو العثور على العقارات القريبة منه أو من المدارس أو من محطات المترو، أو اختيار نقطة مثل مكتبه ليرى ما يمكنه الوصول إليه خلال وقت تنقل محدد بالحافلة أو السيارة أو سيراً على الأقدام.

ولكل عقار معرض صور كامل ومواصفات أساسية وجولة افتراضية ونموذج لطلب المعاينة وزر واتساب بلمسة واحدة. كما تساعد صفحات المناطق مثل لوسيل واللؤلؤة والخليج الغربي والوعب والوكرة الزوار على الاستكشاف حسب الحي.`,
    ),
    features: [
      L('Map search across Qatar', 'البحث على خريطة قطر'),
      L('Find properties near me, near schools or near metro stations', 'عقارات قريبة مني أو من المدارس أو من محطات المترو'),
      L('Travel-time search by bus, car or walking', 'البحث حسب وقت التنقل بالحافلة أو السيارة أو سيراً'),
      L('Listing pages with gallery, virtual tour and viewing requests', 'صفحات عقارات مع معرض صور وجولة افتراضية وطلب معاينة'),
      L('Area pages for Lusail, The Pearl, West Bay and more', 'صفحات مناطق للوسيل واللؤلؤة والخليج الغربي وغيرها'),
      L('One-tap WhatsApp on every listing', 'واتساب بلمسة واحدة في كل عقار'),
      L('Listings managed by the Mirage team', 'عقارات يديرها فريق ميراج بنفسه'),
    ],
    seo: {
      metaTitle: L('Mirage Property Portal with Location Search | M&M', 'بوابة ميراج العقارية مع البحث حسب الموقع | M&M'),
      metaDescription: L(
        'How M&M built the Mirage Property portal in Qatar: map search, properties near schools and metro stations, travel-time search and listings the team manages.',
        'كيف بنت M&M بوابة ميراج العقارية في قطر: البحث على الخريطة، وعقارات قرب المدارس ومحطات المترو، والبحث حسب وقت التنقل، وعقارات يديرها الفريق بنفسه.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── CUQ Ulster University (WordPress) ───────────────────────────────────────
  {
    id: 'cuq-ulster',
    slug: 'cuq-ulster',
    order: 29,
    title: L('CUQ Ulster University', 'جامعة CUQ أولستر'),
    clientName: L('City University Qatar, in partnership with Ulster University', 'جامعة المدينة قطر بالشراكة مع جامعة أولستر'),
    websiteUrl: 'https://cuq-ulster.edu.qa',
    category: L('Education', 'التعليم'),
    projectType: L('University website', 'موقع جامعي'),
    technologies: ['WordPress', 'BeTheme', 'TranslatePress'],
    summary: L(
      'The bilingual website of City University Qatar, which offers UK degrees from Ulster University on its campus in Lusail.',
      'الموقع ثنائي اللغة لجامعة المدينة قطر، التي تقدّم شهادات بريطانية من جامعة أولستر في حرمها الجامعي بلوسيل.',
    ),
    overview: L(
      'City University Qatar offers UK undergraduate and postgraduate degrees from Ulster University, as well as foundation programmes and IELTS testing. Its website has to speak to students, parents and partners at once, in English and Arabic, and turn interest into applications and campus visits.',
      'تقدّم جامعة المدينة قطر شهادات البكالوريوس والدراسات العليا البريطانية من جامعة أولستر، إلى جانب البرامج التأسيسية واختبارات IELTS. وعلى موقعها أن يخاطب الطلاب وأولياء الأمور والشركاء معاً، بالعربية والإنجليزية، وأن يحوّل الاهتمام إلى طلبات التحاق وزيارات للحرم الجامعي.',
    ),
    solution: L(
      `A bilingual WordPress website the university team updates themselves, from programmes and admissions to news and events.

The homepage leads straight to the four things prospective students want most: the degree programmes, booking an appointment with the admissions team, applying online, and a 360° virtual tour of the campus, labs, classrooms and sports facilities.

Behind that sit the full programme pages, admissions and fees, a dedicated IELTS testing centre page for paper and computer based exams, student life, alumni and careers, plus a newsroom that keeps the site fresh.`,
      `موقع ثنائي اللغة على WordPress يحدّثه فريق الجامعة بنفسه، من البرامج والقبول إلى الأخبار والفعاليات.

تقود الصفحة الرئيسية مباشرة إلى أهم أربعة أشياء يبحث عنها الطالب: البرامج الأكاديمية، وحجز موعد مع فريق القبول، والتقديم عبر الإنترنت، وجولة افتراضية بزاوية 360° في الحرم الجامعي والمختبرات والقاعات والمرافق الرياضية.

وخلفها صفحات البرامج كاملة، والقبول والرسوم، وصفحة مخصصة لمركز اختبارات IELTS الورقية والحاسوبية، والحياة الطلابية، والخريجين، والوظائف، إضافة إلى غرفة أخبار تُبقي الموقع متجدداً.`,
    ),
    features: [
      L('English and Arabic versions', 'نسختان بالعربية والإنجليزية'),
      L('Online applications and admissions appointments', 'التقديم عبر الإنترنت وحجز مواعيد القبول'),
      L('360° virtual campus tour', 'جولة افتراضية بزاوية 360° في الحرم الجامعي'),
      L('Programme pages for foundation, undergraduate and postgraduate study', 'صفحات البرامج التأسيسية والبكالوريوس والدراسات العليا'),
      L('IELTS testing centre page', 'صفحة مركز اختبارات IELTS'),
      L('Newsroom, student life, alumni and careers', 'غرفة أخبار والحياة الطلابية والخريجون والوظائف'),
      L('Content managed by the university team', 'محتوى يديره فريق الجامعة بنفسه'),
    ],
    seo: {
      metaTitle: L('CUQ Ulster University Website | Web Development by M&M', 'موقع جامعة CUQ أولستر | تطوير المواقع من M&M'),
      metaDescription: L(
        'How M&M built the bilingual website for City University Qatar and Ulster University: programmes, online applications, a 360° campus tour and IELTS testing.',
        'كيف بنت M&M الموقع ثنائي اللغة لجامعة المدينة قطر وجامعة أولستر: البرامج والتقديم عبر الإنترنت وجولة 360° في الحرم واختبارات IELTS.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── Business Trading Company (WordPress) ────────────────────────────────────
  {
    id: 'btc-doha',
    slug: 'btc-doha',
    order: 32,
    title: L('Business Trading Company', 'شركة الأعمال التجارية'),
    clientName: L('Business Trading Company (BTC)', 'شركة الأعمال التجارية (BTC)'),
    websiteUrl: 'https://btcdoha.com',
    category: L('Retail & Real Estate', 'التجزئة والعقارات'),
    projectType: L('Corporate group website', 'موقع مجموعة شركات'),
    technologies: ['WordPress', 'WPBakery', 'Gravity Forms'],
    summary: L(
      'The corporate website of Business Trading Company, the Qatari group behind Villaggio Mall, Landmark Mall and Gulf Mall.',
      'الموقع المؤسسي لشركة الأعمال التجارية، المجموعة القطرية التي تقف خلف فيلاجيو مول ولاندمارك مول وجلف مول.',
    ),
    overview: L(
      'Business Trading Company (BTC) has shaped retail in Qatar since 1997. It develops and manages some of the country’s best known malls and runs fashion, hospitality, food and entertainment brands. They needed one website that presents the whole group clearly to partners, tenants, shoppers and job seekers.',
      'تساهم شركة الأعمال التجارية (BTC) في تشكيل قطاع التجزئة في قطر منذ عام 1997، إذ تطوّر وتدير بعضاً من أشهر المراكز التجارية في البلاد، وتدير علامات في الأزياء والضيافة والمطاعم والترفيه. واحتاجت إلى موقع واحد يقدّم المجموعة كاملة بوضوح للشركاء والمستأجرين والمتسوقين والباحثين عن عمل.',
    ),
    solution: L(
      `A WordPress website with a premium gold and charcoal design that matches the BTC brand, built so the BTC team can update news, brands and offers themselves.

The homepage introduces every line of business, from asset management and fashion retail to hospitality, F&B, leisure and joint ventures, with the group’s key numbers: more than 3,000 employees, 50 nationalities, 100 brands and 10 countries.

Dedicated pages showcase the malls BTC manages, with full facts for Villaggio, Landmark and Gulf Mall, alongside the brand portfolio, BTC Global, news and events, careers and contact forms.`,
      `موقع على WordPress بتصميم فاخر باللونين الذهبي والفحمي يتماشى مع هوية BTC، مبني ليحدّث فريق الشركة الأخبار والعلامات والعروض بنفسه.

تقدّم الصفحة الرئيسية كل قطاعات المجموعة، من إدارة الأصول وتجارة الأزياء إلى الضيافة والمطاعم والترفيه والمشاريع المشتركة، مع أبرز أرقامها: أكثر من 3,000 موظف و50 جنسية و100 علامة تجارية و10 دول.

وتعرض صفحات مخصصة المراكز التجارية التي تديرها BTC، مع معلومات كاملة عن فيلاجيو ولاندمارك وجلف مول، إلى جانب محفظة العلامات وBTC Global والأخبار والفعاليات والوظائف ونماذج التواصل.`,
    ),
    features: [
      L('Group overview across seven business lines', 'نظرة شاملة على سبعة قطاعات أعمال'),
      L('Mall pages for Villaggio, Landmark and Gulf Mall', 'صفحات لفيلاجيو ولاندمارك وجلف مول'),
      L('Brand portfolio from luxury to high street', 'محفظة علامات من الفاخرة إلى الشعبية'),
      L('Animated key figures', 'أرقام رئيسية متحركة'),
      L('News, events and offers', 'الأخبار والفعاليات والعروض'),
      L('Careers and contact forms', 'نماذج الوظائف والتواصل'),
      L('Content managed by the BTC team', 'محتوى يديره فريق BTC بنفسه'),
    ],
    seo: {
      metaTitle: L('Business Trading Company Website | Web Development by M&M', 'موقع شركة الأعمال التجارية | تطوير المواقع من M&M'),
      metaDescription: L(
        'How M&M built the WordPress website for Business Trading Company in Qatar: the group’s malls, brands, business lines, news and careers in one place.',
        'كيف بنت M&M موقع شركة الأعمال التجارية في قطر على WordPress: المراكز التجارية والعلامات وقطاعات الأعمال والأخبار والوظائف في مكان واحد.',
      ),
    },
    showOnWebDevPage: true,
  },

  // ── ICC Qatar (Laravel) ─────────────────────────────────────────────────────
  {
    id: 'icc-qatar',
    slug: 'icc-qatar',
    order: 30,
    title: L('ICC Qatar', 'غرفة التجارة الدولية قطر'),
    clientName: L('International Chamber of Commerce Qatar', 'غرفة التجارة الدولية قطر'),
    websiteUrl: 'https://iccqatar.org',
    category: L('Semi Government', 'شبه حكومية'),
    projectType: L('Institutional website', 'موقع مؤسسي'),
    technologies: ['Laravel', 'PHP'],
    summary: L(
      'The website of ICC Qatar, the national committee of the International Chamber of Commerce, built on Laravel.',
      'موقع غرفة التجارة الدولية قطر، اللجنة الوطنية لغرفة التجارة الدولية، مبني على Laravel.',
    ),
    overview: L(
      'ICC Qatar represents Qatari businesses within the International Chamber of Commerce, the world business organisation with members in more than 170 countries. They needed one clear place to share news, publications, training, certifications and events, and to make joining ICC simple.',
      'تمثّل غرفة التجارة الدولية قطر الشركات القطرية داخل غرفة التجارة الدولية، منظمة الأعمال العالمية التي تضم أعضاء في أكثر من 170 دولة. احتاجوا إلى مكان واحد وواضح لنشر الأخبار والمنشورات والتدريب والشهادات والفعاليات، وتسهيل الانضمام إلى الغرفة.',
    ),
    solution: L(
      'A custom Laravel website with content the ICC Qatar team keeps up to date themselves. It brings together the newsroom, resources for business (publications, training, certifications and events), the World Chambers Federation, ICC dispute resolution and SME services, membership sign-up and a contact form, so every visitor finds what they need quickly.',
      'موقع مخصص مبني على Laravel يحدّث فريق الغرفة محتواه بنفسه. يجمع غرفة الأخبار، وموارد الأعمال (المنشورات والتدريب والشهادات والفعاليات)، واتحاد الغرف العالمي، وخدمات تسوية النزاعات ودعم الشركات الصغيرة والمتوسطة، والتسجيل في العضوية، ونموذج التواصل، ليجد كل زائر ما يحتاجه بسرعة.',
    ),
    features: [
      L('Newsroom with categories', 'غرفة أخبار مصنّفة'),
      L('Resources hub: publications, training, certifications and events', 'مركز موارد: منشورات وتدريب وشهادات وفعاليات'),
      L('Dispute resolution and SME service highlights', 'إبراز خدمات تسوية النزاعات ودعم الشركات الصغيرة والمتوسطة'),
      L('Membership sign-up', 'التسجيل في العضوية'),
      L('Email alerts sign-up', 'الاشتراك في التنبيهات البريدية'),
      L('Contact form with location map', 'نموذج تواصل مع خريطة الموقع'),
    ],
    clientLogoAssetId: 'image-618602357a73b3b175b39ded9e2241cc510271bf-1218x918-webp',
    seo: {
      metaTitle: L('ICC Qatar Website on Laravel | Web Development by M&M', 'موقع غرفة التجارة الدولية قطر | تطوير المواقع من M&M'),
      metaDescription: L(
        'How M&M built the ICC Qatar website on Laravel: newsroom, publications, training, certifications, events and membership in one place.',
        'كيف بنت M&M موقع غرفة التجارة الدولية قطر على Laravel: الأخبار والمنشورات والتدريب والشهادات والفعاليات والعضوية في مكان واحد.',
      ),
    },
    showOnWebDevPage: true,
  },
]
