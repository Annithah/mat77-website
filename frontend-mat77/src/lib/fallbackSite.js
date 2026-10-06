import seed from './serviceSeed.json'

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const fallbackSite = {
  settings: {
    company_name: 'MAT77 Ltd.',
    legal_name: 'Mat77 Inc.',
    tagline:
      'We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.',
    email: 'hello@mat77.com',
    motto: 'MAT77 Corporate Group',
    about_mission:
      'We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands, so you have a local contact and an international network.',
    about_highlights: 'Local offices, international reach|Clear advice and practical delivery|Education pathways through Wing South North',
  },
  offices: [
    { country: 'Uganda', label: 'UGANDA', phone: '+256794472279', email: 'hello@mat77.com', isLiaison: false },
    { country: 'Burundi', label: 'BURUNDI', phone: '+25766340966', email: 'hello@mat77.com', isLiaison: false },
    { country: 'Rwanda', label: 'RWANDA', phone: '+250735773789', email: 'hello@mat77.com', isLiaison: false },
    { country: 'Netherlands', label: 'Liaison: Netherlands', phone: '+31685818238', email: 'hello@mat77.com', isLiaison: true },
  ],
  stats: [
    { label: 'Students Supported', value: '5,000+', emoji: 'graduation-cap' },
    { label: 'University Partners', value: '200+', emoji: 'landmark' },
    { label: 'Countries Reached', value: '65+', emoji: 'globe' },
  ],
  services: seed.north.map((item) => ({
    name: item.name,
    slug: slugify(item.name),
    description: item.description,
    headline: item.headline,
    body: item.body,
    highlights: item.highlights,
    icon: item.icon,
    imageUrl: null,
  })),
  partners: [
    { name: 'Sanlam – Allianz', logoUrl: null, websiteUrl: 'https://rw.sanlamallianz.com/' },
    { name: 'Bizicom Group', logoUrl: null, websiteUrl: 'https://bizicomgroup.com/' },
    { name: 'Enoveta Inc', logoUrl: null, websiteUrl: 'https://enoveta.com' },
  ],
  pages: [
    {
      slug: 'home',
      title: 'Home',
      eyebrow: 'MAT77 Corporate Group',
      headline: 'Global|Solutions',
      body: 'We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      slug: 'about',
      title: 'About',
      eyebrow: 'Who we are',
      headline: 'About|Our Work',
      body: 'MAT77 Ltd is a corporate group with two wings that work together. Visitors start on Services, then choose the wing that matches their need.\n\nWing North South supports organisations. Wing South North supports students, professionals and families.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      slug: 'services',
      title: 'Services',
      eyebrow: 'What we offer',
      headline: 'Our|Services',
      body: 'MAT77 offers two kinds of service. Choose the wing that matches what you need.\n\nWing North South is for organisations. Wing South North is for students, professionals and families who want to study or move abroad.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      slug: 'north-south',
      title: 'Wing North South',
      eyebrow: 'For organisations',
      headline: 'Wing North|South',
      body: 'These services are for companies, public bodies and programmes.\n\nEach card tells you who the service is for and what you can expect. Open it for the full page.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      slug: 'gateway',
      title: 'Wing South North',
      eyebrow: 'For students and professionals',
      headline: 'Wing South|North',
      body: 'These services are for students, professionals and families.\n\nOpen a service to read how that step works, what you will need, and what we handle with you.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      slug: 'partners',
      title: 'Partners',
      eyebrow: 'Who we work with',
      headline: 'Our Partners',
      body: 'Selected organisations we collaborate with so clients receive work they can trust.',
      imageUrl: null,
      videoUrl: null,
    },
    {
      slug: 'contact',
      title: 'Contact',
      eyebrow: 'Start a conversation',
      headline: "Let's Talk",
      body: 'Tell us what you need in a few lines. The MAT77 team will respond, and you can also call or email the office listed in the footer.',
      imageUrl: null,
      videoUrl: null,
    },
  ],
  gateway: {
    support: seed.south.map((item) => ({
      kind: 'support',
      title: item.title,
      description: item.description,
      highlights: item.highlights || '',
      icon: item.icon,
      imageUrl: null,
      stepNumber: null,
    })),
    process: [
      ['Free Consultation', 'A first meeting to understand your goals, timeline and budget.', '01'],
      ['Program Selection', 'We agree the universities and opportunities that are a realistic fit.', '02'],
      ['Document Preparation', 'We help you gather and check the documents each institution needs.', '03'],
      ['Application Submission', 'Applications go in on time, complete, and in the required format.', '04'],
      ['Visa Processing', 'After an offer, we support the visa file and next administrative steps.', '05'],
      ['Travel & Departure', 'We help you plan travel and prepare for arrival.', '06'],
    ].map(([title, description, stepNumber]) => ({
      kind: 'process',
      title,
      description,
      icon: null,
      imageUrl: null,
      stepNumber,
    })),
    why: [
      ['Better job prospects after study', 'Study routes chosen with work and career in mind, not only admission.', 'thumbs-up'],
      ['Clearer costs of study and living', 'We help you understand fees and living costs before you commit.', 'dollar-sign'],
      ['A path into international careers', 'Support that continues beyond the application itself.', 'briefcase'],
      ['A fuller life while you study', 'Guidance on culture, community and what daily life can look like.', 'users'],
      ['Work-study options where they exist', 'We explain where you may be able to work while studying.', 'clock'],
      ['Someone to call when you need help', 'A support desk through the process, not only at the start.', 'handshake'],
    ].map(([title, description, icon]) => ({
      kind: 'why',
      title,
      description,
      icon,
      imageUrl: null,
      stepNumber: null,
    })),
  },
  slides: [],
}
