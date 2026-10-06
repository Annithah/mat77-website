export const photos = {
  meeting: '/photos/meeting.jpg',
  office: '/photos/office.jpg',
  campus: '/photos/campus.jpg',
  students: '/photos/students.jpg',
  handshake: '/photos/handshake.jpg',
  airport: '/photos/airport.jpg',
  landscape: '/photos/landscape.jpg',
  city: '/photos/city.jpg',
  talk: '/photos/talk.jpg',
  counsel: '/photos/counsel.jpg',
  discuss: '/photos/discuss.jpg',
  family: '/photos/family.jpg',
  factory: '/photos/factory.jpg',
  construction: '/photos/construction.jpg',
  energy: '/photos/energy.jpg',
  water: '/photos/water.jpg',
  finance: '/photos/finance.jpg',
  insurance: '/photos/insurance.jpg',
  logistics: '/photos/logistics.jpg',
  buildings: '/photos/buildings.jpg',
  housing: '/photos/housing.jpg',
  engineering: '/photos/engineering.jpg',
  training: '/photos/training.jpg',
  climate: '/photos/climate.jpg',
  lecture: '/photos/lecture.jpg',
  study: '/photos/study.jpg',
  passport: '/photos/passport.jpg',
  plane: '/photos/plane.jpg',
  packing: '/photos/packing.jpg',
  workshop: '/photos/workshop.jpg',
}

function trio(items) {
  return items.map(([src, alt, caption]) => ({ src, alt, caption }))
}

const northShots = {
  consultancy: trio([
    [photos.meeting, 'A working meeting around a table', 'Work starts in the room, not on a slide.'],
    [photos.discuss, 'People talking through a decision', 'Owners, cost and risk named early.'],
    [photos.workshop, 'A team working through a plan', 'A path someone on your side can explain.'],
  ]),
  'it-and-digitalization': trio([
    [photos.office, 'People working at screens in an office', 'The daily job comes before the product catalogue.'],
    [photos.engineering, 'A person using a digital workstation', 'Staff should be able to run the screens without us.'],
    [photos.training, 'A training session in progress', 'A system nobody can run is not finished work.'],
  ]),
  'climate-and-environmental-sustainability': trio([
    [photos.climate, 'A forest landscape', 'A target without a first year of work is not a programme.'],
    [photos.energy, 'Wind turbines on a ridge', 'Progress should be something a funder can read.'],
    [photos.landscape, 'Open land in East Africa', 'The work has to hold at the site, not only on a slide.'],
  ]),
  'finance-and-banking': trio([
    [photos.finance, 'Financial documents and a calculator', 'One file a bank or board can actually read.'],
    [photos.handshake, 'An agreement after a conversation', 'The decision remains theirs. The file is yours.'],
    [photos.office, 'An office ready for a serious meeting', 'Numbers, story and relationships in one place.'],
  ]),
  'insurance-services': trio([
    [photos.insurance, 'A signed document and a pen', 'Cover that matches how you actually operate.'],
    [photos.factory, 'An industrial workplace', 'Sites, vehicles, cargo and staff named in the same file.'],
    [photos.handshake, 'Partners agreeing cover', 'Leadership should know what is protected and what is not.'],
  ]),
  'water-energy-and-mineral-resources': trio([
    [photos.water, 'Open water', 'The resource, the people and the money in one brief.'],
    [photos.energy, 'Renewable energy infrastructure', 'A slide that cannot survive the field is not a plan.'],
    [photos.landscape, 'Land and sky in the region', 'Someone at the site should be able to explain the next actions.'],
  ]),
  'industrialization-and-manufacturing': trio([
    [photos.factory, 'People at work in a plant', 'The line, the supply and quality have to hold.'],
    [photos.engineering, 'Hands on industrial equipment', 'The operators stay yours after we leave.'],
    [photos.workshop, 'A team reviewing production', 'A plan on paper that cannot become production is not finished.'],
  ]),
  'infrastructure-development': trio([
    [photos.construction, 'A construction site', 'An asset that can be financed, built and kept running.'],
    [photos.city, 'A city and public works', 'Design, money and local conditions stay one brief.'],
    [photos.buildings, 'Completed buildings', 'Risks named before the first contractor arrives.'],
  ]),
  'transport-and-logistics': trio([
    [photos.logistics, 'Goods moving through a warehouse', 'The whole corridor, not only one truck.'],
    [photos.airport, 'Aircraft and cargo movement', 'Who is responsible when a load sits.'],
    [photos.city, 'A regional route through a city', 'Origin, border, warehouse and last mile in one plan.'],
  ]),
  'real-estate': trio([
    [photos.buildings, 'Commercial buildings', 'A property decision a board can reuse.'],
    [photos.housing, 'A residential building', 'Location, title, cost and use as one case.'],
    [photos.city, 'A city street of buildings', 'Buy, develop, hold, lease or sell — named plainly.'],
  ]),
  engineering: trio([
    [photos.engineering, 'Technical work in progress', 'Specialists connected to the business case.'],
    [photos.construction, 'A site under construction', 'Solutions that can be built and then run.'],
    [photos.factory, 'Plant equipment', 'The brief and the drawing have to match.'],
  ]),
  'capacity-building': trio([
    [photos.training, 'People in a training room', 'Skills that remain after the project team leaves.'],
    [photos.workshop, 'A coaching conversation at work', 'The work continues when we are not in the room.'],
    [photos.lecture, 'A group learning together', 'Coaching tied to the job, not a one-off workshop.'],
  ]),
  'impact-assessment': trio([
    [photos.discuss, 'A team reviewing evidence', 'A study a board or funder can actually use.'],
    [photos.climate, 'Land and environment in view', 'What already changed, written plainly.'],
    [photos.workshop, 'People working through findings', 'Evidence, not another unused report.'],
  ]),
  'research-and-development-r-and-d': trio([
    [photos.engineering, 'Applied research in a workspace', 'A question that must leave the folder.'],
    [photos.workshop, 'A pilot being tested with the team', 'A named owner in your organisation.'],
    [photos.office, 'A working lab or office bench', 'Universities and labs as partners, not the only client.'],
  ]),
  'research-and-development-randd': trio([
    [photos.engineering, 'Applied research in a workspace', 'A question that must leave the folder.'],
    [photos.workshop, 'A pilot being tested with the team', 'A named owner in your organisation.'],
    [photos.office, 'A working lab or office bench', 'Universities and labs as partners, not the only client.'],
  ]),
}

const southShots = {
  'university-selection': trio([
    [photos.campus, 'A university campus', 'A shortlist you can explain at home.'],
    [photos.lecture, 'Students in a lecture hall', 'Stretch, fit and cost named honestly.'],
    [photos.family, 'A family talking through a decision', 'Parents can sit in the same conversation.'],
  ]),
  'application-assistance': trio([
    [photos.study, 'A student preparing documents', 'A complete file, not a last-minute pack.'],
    [photos.counsel, 'An adviser reviewing papers with a client', 'Names, dates and attachments checked.'],
    [photos.talk, 'Two people working through a form', 'You always see what is going in.'],
  ]),
  'visa-support': trio([
    [photos.passport, 'Travel documents ready for a visa file', 'A complete, consistent visa pack.'],
    [photos.counsel, 'An adviser talking through next steps', 'You know what is missing before the counter.'],
    [photos.airport, 'An international departure hall', 'The file starts after an offer is in hand.'],
  ]),
  'travel-arrangements': trio([
    [photos.plane, 'An aircraft ready for departure', 'Dates that fit visa and term.'],
    [photos.airport, 'Travellers in an airport', 'A checklist for the week you fly.'],
    [photos.packing, 'Bags packed for a journey', 'Organised travel, not a last-minute scramble.'],
  ]),
  'pre-departure-briefing': trio([
    [photos.family, 'A family preparing for a move', 'What to expect before you travel.'],
    [photos.talk, 'A briefing conversation', 'Packing, money, phones and who to call.'],
    [photos.students, 'Students arriving on a campus', 'First days walked through in advance.'],
  ]),
  'accommodation-guidance': trio([
    [photos.housing, 'Student or city housing', 'Options compared to your budget.'],
    [photos.campus, 'Housing near a campus', 'What to look for before you arrive.'],
    [photos.city, 'A neighbourhood in a city', 'A contract checklist before deposit.'],
  ]),
}

const defaultNorth = trio([
  [photos.meeting, 'A working meeting around a table', 'Work starts in the room, not on a slide.'],
  [photos.handshake, 'An agreement after a conversation', 'A case a board can reuse the next morning.'],
  [photos.discuss, 'People talking through a decision', 'Owners, cost and risk named early.'],
])

const defaultSouth = trio([
  [photos.counsel, 'An adviser in conversation with a client', 'The first hour should already be useful.'],
  [photos.family, 'A family talking through a decision', 'Parents can sit in the same conversation.'],
  [photos.campus, 'A campus path abroad', 'A named person, not another inbox.'],
])

export function serviceShots(slug, photoset = 'north') {
  const key = String(slug || '')
  if (photoset === 'south') return southShots[key] || defaultSouth
  return northShots[key] || defaultNorth
}

export const aboutDeep = {
  eyebrow: 'The group',
  headline: 'How we stay|with the work',
  hero:
    'MAT77 is one group with two doors into the same house. Organisations come when a plan has to be staffed, funded and explained. Students and families come when they want a path to study or work abroad that they can follow without guessing.',
  proof: [
    { label: 'Students supported', value: '5,000+' },
    { label: 'University partners', value: '200+' },
    { label: 'Countries reached', value: '65+' },
    { label: 'Offices', value: '4' },
  ],
  narrative: [
    'Most visitors do not need a slogan. They need to know who does the work, how long it takes, and who they can call when something is unclear. That is how we write and how we operate.',
    'Wing North South sits with companies, public bodies and programmes. We look at how the work actually runs — the people, the money, the partners, the field — and we help you choose a path that can be delivered. Consultancy, digital systems, finance, climate, infrastructure and the other sector services all live in this wing.',
    'Wing South North sits with students, professionals and families. We stay from the first conversation through university choice, applications, visas, travel and the first weeks after arrival. Each step is a page you can read before you start.',
    'The two wings share offices, partners and a habit of plain language. A company in Kigali and a family in Kampala should both be able to explain what happens next after one meeting.',
  ],
  model: [
    {
      title: 'A named person',
      body: 'You are not passed between inboxes. The first reply comes from someone who can take the work, or who will tell you who will.',
    },
    {
      title: 'A path you can staff',
      body: 'For organisations that means owners, costs and risks named early. For families that means a checklist, a timeline and a cost you can discuss at home.',
    },
    {
      title: 'Stay after the first meeting',
      body: 'Advice that ends when the workshop ends is not useful. Training, handover, visa files and travel dates are part of the same job.',
    },
  ],
  expect: [
    {
      title: 'What we will ask',
      body: 'What you are trying to do, by when, and what you can spend. Incomplete information is fine. We would rather start with a short, honest note than a long file that hides the real constraint.',
    },
    {
      title: 'What we will not do',
      body: 'We will not promise a visa, an admission or a project outcome we cannot control. We will not hide fees inside a brochure. If we are not the right firm, we say so in the first conversation.',
    },
    {
      title: 'What you leave with',
      body: 'A written next step, a named contact, and a clear view of what happens if you say yes — and what happens if you wait.',
    },
  ],
  faqs: [
    {
      q: 'Are the two wings separate companies?',
      a: 'No. They are two service doors of MAT77 Ltd. The same group, the same offices, and the same standard of writing things down so you can act.',
    },
    {
      q: 'Do I need to know which service I want before I write?',
      a: 'No. Name the wing if you can — North South for organisations, South North for study pathways. If you cannot, write the problem in a few lines. We will tell you which page to open.',
    },
    {
      q: 'Where should I start if I am outside East Africa?',
      a: 'Write through Contact, or call the Netherlands liaison desk. The local offices still handle delivery. The desk is there so European partners and universities have a route that is already open.',
    },
    {
      q: 'Do you only work with large organisations?',
      a: 'No. We work with companies, public bodies, programmes, and with students and families. The size of the file matters less than whether we can be useful.',
    },
  ],
}

export const servicesDeep = {
  headline: 'What we can|take on',
  hero: [
    'This page is the map of the work. Every MAT77 service sits in one of two wings. Read the wing first, then open the service that matches the problem. Each service has its own page, written so you can see who it is for, what we do, what you will need, and how to begin.',
    'We do not hide the work behind a slogan. If a page is not the right fit, the next one is one click away — or you write to us and we tell you which door to use.',
  ],
  whyCome: [
    {
      title: 'The plan looks good and will not run',
      body: 'Staff will not follow the process. The system sits unused. A climate target has no first year of work. Infrastructure cannot be financed as designed. Wing North South is built for that kind of brief.',
    },
    {
      title: 'The study path is a pile of rumours',
      body: 'The shortlist does not match the budget. A visa file is missing one document. Nobody can say what happens after an offer arrives. Wing South North is built so a family can follow the path without guessing.',
    },
    {
      title: 'You need a person, not another inbox',
      body: 'The first reply should come from someone who can take the work, or who will tell you who will. That is true for a company in Kigali and for a parent in Kampala.',
    },
  ],
  who: [
    'Leadership teams that need a decision they can explain to a board or a funder.',
    'Public bodies and programmes that must be staffed, financed and reported.',
    'Manufacturers, operators and project sponsors who need the work to hold in the field.',
    'Students choosing a first degree or a master’s programme abroad.',
    'Professionals who need a study or career pathway that still fits work and family.',
    'Parents and sponsors who want costs, documents and next steps in one place.',
  ],
  engagement: [
    {
      step: '01',
      title: 'A short first note',
      body: 'Write what you are trying to do, by when, and any budget you can share. Incomplete information is fine. We would rather start honest than start with a file that hides the real constraint.',
    },
    {
      step: '02',
      title: 'We name the wing and the service',
      body: 'If the need is a company, a ministry or a programme, we start in North South. If the need is a person who wants to study or move, we start in South North. If both apply, we say so and we set the order.',
    },
    {
      step: '03',
      title: 'You read the page',
      body: 'Every service is a full page: who it is for, what we do, and what to have ready. If it is the wrong page, you open the next one. Nothing is locked by the first click.',
    },
    {
      step: '04',
      title: 'We agree the first piece of work',
      body: 'A paid scope starts only when it is written down: what we will do, what you will do, and what we cannot promise. The first conversation itself is to see whether we are the right partner.',
    },
    {
      step: '05',
      title: 'We stay through delivery',
      body: 'Training, handover, visa files, travel dates and the first weeks after arrival are part of the same job. Advice that ends when the workshop ends is not useful to us or to you.',
    },
    {
      step: '06',
      title: 'You can explain it the next morning',
      body: 'A board, a family or a project team should be able to reuse the language. If only the consultant understands the output, we have failed.',
    },
  ],
  needFromYou: [
    'The outcome you want, even if you cannot name the service yet.',
    'A timeline, even if it is only “this year” or “before September”.',
    'Any document that already exists: a plan, a refusal, an offer, a set of accounts, a transcript.',
    'The constraint you do not want to write in a brochure: budget, capacity, politics, family.',
  ],
  notFor: [
    'A guaranteed admission, visa or project result we do not control.',
    'A logo on a report with no one left on the line after the workshop.',
    'A hidden fee inside a pretty pack. If a paid scope starts, it is written first.',
  ],
  platform: [
    {
      wing: 'north-south',
      kicker: 'For organisations',
      title: 'Wing North South',
      body: 'Consultancy and sector services for companies, public bodies and programmes. We help you decide what to do, then stay while the work is delivered — digital systems, finance, climate, infrastructure, industry, and the other services listed below.',
      points: [
        'A diagnosis tied to how the work actually runs',
        'A plan with owners, cost and risk',
        'Delivery support, training and handover',
      ],
    },
    {
      wing: 'south-north',
      kicker: 'For students and professionals',
      title: 'Wing South North',
      body: 'Study and career pathways abroad. We guide you from the first conversation through university choice, applications, visas, travel and arrival, so you always know the next step and who to call.',
      points: [
        'A shortlist that matches goals, budget and results',
        'Complete files, not last-minute attachments',
        'Visa, travel and arrival handled as one path',
      ],
    },
  ],
  conversation: {
    kicker: 'How the work starts',
    title: 'The first useful hour is a conversation',
    body: [
      'Most briefs do not arrive as a finished scope. They arrive as a conversation: a director who cannot get a process to run, a parent who has three university names and no cost, a student who has an offer and a visa list they do not understand.',
      'We sit in that conversation first. We ask what you are trying to do, what has already been tried, and what you cannot spend. Then we name the wing, the service, and the next written step. If we are not the right partner, that hour is still useful — you leave knowing why.',
    ],
  },
  firstMeeting: [
    {
      title: 'What we will cover',
      body: 'The outcome you want, the constraint you can name, the documents you already have, and who else has to agree. We do not need a perfect file. We need an honest start.',
    },
    {
      title: 'What we will not sell you',
      body: 'A guaranteed admission, visa or project result. A pack of slides with no owner. A fee that appears only after you have already started. If paid work begins, it is written first.',
    },
    {
      title: 'What you leave with',
      body: 'The name of the wing and the service that fits, a list of what to send next, and a person who will still answer after the meeting. If another firm is a better start, we say so.',
    },
  ],
  northStory: [
    'Organisations come to this wing when a plan looks good on paper and is hard to run. That may be a process staff will not follow, a system that sits unused, a climate target with no first year of work, or infrastructure that cannot be financed as designed.',
    'We start with how the work actually happens: who does it, where it gets stuck, and what a board or funder will ask next. Then we write a path that can be staffed in East Africa and, when needed, connected to partners in Europe.',
    'Consultancy is the right first page if the problem is still being named. If you already know the sector — digital systems, finance, climate, infrastructure, industry — open that service. Each page is a full explanation, not a slogan.',
    'Delivery is part of the same job. Training, handover and the first weeks after a workshop are not extras we add at the end. If only the consultant understands the output, we have failed.',
  ],
  southStory: [
    'Families and professionals come to this wing when they want to study or move abroad and do not want to assemble the path from rumours. The work is practical: which schools fit, which documents are missing, what a visa file needs, and when to book a flight.',
    'We do not promise an offer or a visa. We do promise a file that is complete, a cost you can discuss at home, and a person who is still there after the application goes in.',
    'University selection comes first when the shortlist is still open. Application assistance comes next when a school is chosen. Visa, travel, briefing and housing follow the offer. You can enter at the step you are already on.',
    'Parents and sponsors are part of the same conversation. A student should be able to explain the next step, the cost, and who to call — in language a family can reuse the next morning.',
  ],
  northClusters: [
    {
      title: 'Decide, then stay',
      body: 'Consultancy is for leadership that still needs to name the problem. Capacity building is for teams that must run the work after we leave. Impact assessment and research sit here when a board or funder needs evidence, not another unused report.',
      services: ['Consultancy', 'Capacity Building', 'Impact Assessment', 'Research & Development (R&D)'],
    },
    {
      title: 'Systems, money and cover',
      body: 'Digital tools only help if staff will use them. Finance and banking work only if the numbers can be explained. Insurance only helps if it matches how you actually operate. These three pages are for organisations that need the back office to hold.',
      services: ['IT & Digitalization', 'Finance & Banking', 'Insurance services'],
    },
    {
      title: 'Work that has to hold in the field',
      body: 'Climate programmes, water and energy, manufacturing, infrastructure, transport, property and engineering. These pages are for sponsors who need owners, cost and risk named before the first contractor arrives.',
      services: [
        'Climate & Environmental sustainability',
        'Water, Energy and Mineral Resources',
        'Industrialization & Manufacturing',
        'Infrastructure Development',
        'Transport and Logistics',
        'Real Estate',
        'Engineering',
      ],
    },
  ],
  southClusters: [
    {
      title: 'Choose a school you can actually attend',
      body: 'University selection is the first honest conversation: goals, results, budget, and whether a family can live with the cost. We shortlist programmes you can explain at home — not a list copied from a ranking.',
      services: ['University Selection'],
    },
    {
      title: 'Put a complete file on the desk',
      body: 'Application assistance is for essays, transcripts and forms that have to be reviewed by a real admissions officer. We check the list before the file leaves, so you are not sending last-minute attachments.',
      services: ['Application Assistance'],
    },
    {
      title: 'After the offer: visa, travel, arrival',
      body: 'Visa support, travel arrangements, pre-departure briefing and accommodation guidance are one path. An offer is not the end of the work. The first weeks after arrival still belong to the same conversation.',
      services: ['Visa Support', 'Travel Arrangements', 'Pre-Departure Briefing', 'Accommodation Guidance'],
    },
  ],
  outcomes: [
    {
      title: 'A decision you can explain',
      body: 'Boards, families and project teams leave with language they can reuse — not a slide deck that only the consultant understands.',
    },
    {
      title: 'A file that is ready',
      body: 'Applications, visa packs, project briefs and handover notes are checked against a list before they leave the office.',
    },
    {
      title: 'Someone still on the line',
      body: 'Delivery, training, travel dates and the first weeks after arrival are part of the same relationship.',
    },
  ],
  faqs: [
    {
      q: 'Can I open more than one service?',
      a: 'Yes. Many organisation briefs touch consultancy and one sector service. Many study files need university selection and then applications and visas. We will tell you the order.',
    },
    {
      q: 'How long does a first reply take?',
      a: 'Write through Contact. A named person on the MAT77 team reads the message and routes it. A short, clear note is enough to start.',
    },
    {
      q: 'Do you charge for the first conversation?',
      a: 'The first conversation is to see whether we are the right partner. If a paid scope starts after that, we say so in writing before the work begins.',
    },
    {
      q: 'What if I am not sure between the two wings?',
      a: 'If the need is a company, a ministry or a programme, start with North South. If the need is a person who wants to study or move, start with South North. If both apply, write both in the message.',
    },
    {
      q: 'Do I have to start at the first service in the list?',
      a: 'No. Organisations can open consultancy or the sector page they already know. Students can enter at university selection, or later at visas and travel if an offer is already in hand. We will tell you if you skipped a step that still matters.',
    },
    {
      q: 'Will you write to my board, my family, or my funder?',
      a: 'Yes, when that is part of the agreed work. The language should be reusable. If only we understand the output, the work is not finished.',
    },
    {
      q: 'Can a parent sit in the first conversation?',
      a: 'Yes. For study pathways we expect it. Costs, documents and timing are easier when the people who will pay and the person who will travel hear the same next step.',
    },
    {
      q: 'Do you work only from one office?',
      a: 'No. Local offices in Uganda, Burundi and Rwanda handle delivery. The Netherlands desk is there so European partners and universities have a route that is already open.',
    },
    {
      q: 'What should I attach to the first message?',
      a: 'Anything you already have: a plan, a refusal, an offer, accounts, a transcript. If you have nothing, write three sentences. A short honest note is enough to start.',
    },
  ],
}
