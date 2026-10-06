type Faq = { q: string; a: string }

type Essay = {
  essay?: string[]
  practice?: string[]
  timing?: string[]
  looksLike?: string[]
  who?: string
  process?: string[]
  ready?: string[]
  leave?: string
  notDo?: string
  faqs?: Faq[]
}

export const northEssays: Record<string, Essay> = {
  Consultancy: {
    essay: [
      "Consultancy at MAT77 is the place organisations start when the work is real and the next step is not yet named. You may have a process that is slow, a team that ignores a new rule, a board that wants a decision by a date, or three versions of the same problem in three offices. We sit in that confusion with you. We do not begin with a framework imported from another country. We begin with how the work actually runs here: who does it, where it gets stuck, what a funder or a board will ask next, and what you can actually staff.",
      "We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands. That mix matters. You get a local contact who understands the region, and a route into European partners, universities and markets when the brief needs that desk. The output is a path that can be explained the next morning - not a slide deck that dies when the workshop ends.",
      "A typical brief starts with a short honest note. You do not need a full terms of reference. You need the outcome you want, even if you cannot name the service yet; a timeline, even if it is only this year; and the constraint you do not want in a brochure: budget, capacity, or politics. We would rather start with an incomplete file than a long one that hides the real problem.",
      "Then we map the work. We sit with the people who actually do it, not only with the people who commissioned the study. We look at owners, handovers, documents that exist, and documents that everyone pretends exist. We write what we see in language a board can reuse. If we are not the right firm, we say so early. If a sector page should lead - digital, finance, climate, infrastructure, industry - we tell you the order.",
      "The plan that follows is not a catalogue of options. It has owners, cost, risk and a first piece of work. Paid scope starts only when that is written down: what we will do, what you will do, and what we cannot promise. We stay through delivery, training and handover so the plan does not live only in our heads.",
      "Many organisations have already paid for advice that never became work. This page exists so that does not happen again. The test is simple. After we leave the room, can someone on your side explain the next step, who owns it, and what it costs?",
    ],
    practice: [
      "Sit with leadership and the people who run the daily work, in East Africa and, when needed, through the Netherlands desk.",
      "Map how the process actually happens: owners, delays, documents, and the version of the story a board already believes.",
      "Write a diagnosis tied to operations, not a generic maturity model.",
      "Name the first piece of work, the owner, the cost band, and the risk that would stop it.",
      "Stay through delivery and handover so the plan is used, not filed.",
      "Tell you plainly when another MAT77 service should lead, or when we are not the right partner.",
      "Leave language a colleague who missed the meeting can reuse the next morning.",
    ],
    timing: [
      "The first conversation is not a paid project. It is long enough to name the wing, the likely service, and the next written step. If paid work begins, that is written down first: scope, owners, and what we will not promise.",
      "A short diagnosis can be days or a few weeks, depending on how many offices, documents and people have to be heard. Delivery support runs for as long as the first piece of work needs a named contact. We will not guess a slogan-length timeline before we have seen the file.",
      "Fees are agreed in writing. We will not hide a fee inside a pretty pack. If the brief is too small to be useful, or too large for us to staff honestly, we will say so rather than stretch a quote.",
    ],
    looksLike: [
      "A public programme that looks funded on paper and stalls when district staff have to run it.",
      "A family business that has grown past the owner's memory and now needs a written path.",
      "Two partners who commissioned the same study and received two different next steps.",
    ],
    process: [
      "A first note from you: the outcome, the constraint, and any plan or report you already have. A short call is enough if writing is hard.",
      "We sit with the people who do the work and the people who must approve it. We map owners, delays and the documents that actually exist.",
      "We write a diagnosis you can brief: what is happening, why it is stuck, and which service should lead if this is not only consultancy.",
      "We agree a first piece of work with owners, cost, risk and a named MAT77 contact.",
      "We stay through that first delivery, including training and handover, so the plan is used.",
      "We review with you: what changed, what still needs a sector page, and whether we should step back.",
    ],
    leave: "You should also leave knowing whether Consultancy should stay in the lead, or whether digital, finance, climate or another page should take the next month. That order is part of the work, not an afterthought.",
    notDo: "We will not pretend a workshop is delivery. We will not keep a retainer running when the useful work has stopped. If the honest answer is that you need a specialist we do not have, we will say that rather than invent a workstream.",
    faqs: [
      {
        q: "Can this be done only in English, or also in French?",
        a: "We work in the language the room actually uses. Kampala, Kigali, Bujumbura and the Netherlands desk are not the same room. We will tell you who can sit in yours.",
      },
      {
        q: "Do you work with government as well as companies?",
        a: "Yes. Public bodies and programmes use this page when a decision has to be staffed and explained. The method is the same: how the work runs, then a plan someone can own.",
      },
      {
        q: "What if we already have a consultant on site?",
        a: "Bring that into the first note. We will not duplicate a live contract. We will tell you whether we should wait, sit alongside, or stay out.",
      },
      {
        q: "Is this strategy, operations, or both?",
        a: "Both, when they have split. A strategy nobody can run is not finished. An operation nobody can explain to a board is not finished either. We hold them in one brief.",
      },
    ],
  },
  "IT & Digitalization": {
    essay: [
      "Digital work at MAT77 starts with the daily job, not with a product catalogue. A tool is supposed to help. Instead, people keep a parallel spreadsheet. Two offices cannot see the same number. A licence is paid and unused. The process was designed in a capital city and cannot be entered from the field. That is the usual starting point.",
      "We map what must happen, who does it, and where information gets stuck. Only then do we choose, configure, connect or retire a system. We do not begin with a brand name. We begin with whether staff will actually use the screen in front of them.",
      "East African organisations often already pay for more software than they use. The first useful hour is frequently to see what to keep and what to stop paying for. We will tell you when a tool you already bought can be made to work, and when it cannot.",
      "When a new setup is needed, we test it with the people who will run it - finance, operations, field teams, managers who need a simple report. Training is part of this page. A system nobody can run is not a finished job. Handover is written so a vendor call is not required for a weekly number.",
      "Reporting has to be something a manager can read without us in the room. If the only person who understands the dashboard is the consultant, we have failed. Capacity building sits next to this page when the gap is skills after go-live. Finance sits next to it when the block is banking data rather than the tool.",
      "We work across offices in Uganda, Burundi and Rwanda, and with partners through the Netherlands desk when a European system or vendor is part of the brief. The point is a setup you can operate, not a platform that looks modern in a demo.",
    ],
    practice: [
      "Map the daily process before any product is chosen or kept.",
      "List licences and systems you already pay for, and say which to keep, fix, or stop.",
      "Agree what must connect: finance, operations, reporting, field teams.",
      "Configure and test with the people who will use the screens, including field offices.",
      "Train operators and managers, and leave a short guide they can follow without us.",
      "Set simple reporting a manager can read without calling a vendor.",
      "Stay for the first weeks after go-live while the parallel spreadsheet is actually retired.",
    ],
    timing: [
      "A process map and a keep-or-stop view of current tools can be done in a short first phase. Building or fixing a live system takes longer, and we will not quote a go-live date until we have seen who must be trained and which offices must enter data.",
      "The first conversation is free of a project fee. Paid work starts when the scope is written: which process, which tools, who owns the data, who will run it after we leave.",
      "We do not sell one software brand. If a purchase is required, that is a written decision with an owner, not a commission we hide.",
    ],
    looksLike: [
      "A licence renewed every year that nobody in the office can log into.",
      "A warehouse or field site that still uses paper because the system only works on head-office internet.",
      "A manager who waits three days for a number that should be on one screen.",
    ],
    process: [
      "You describe the process that is failing, in plain language, and name who currently owns the data and the tools.",
      "We map the daily job across offices, including the unofficial spreadsheet people actually trust.",
      "We agree what to keep, fix, connect or stop paying for, before any new product is chosen.",
      "We configure and test with the users, not only with IT.",
      "We train, hand over, and stay through the first weeks of live use.",
      "We confirm that a manager can get a report and a staff member knows which screen to use. Then we step back, or we open Capacity Building if skills are still the gap.",
    ],
    leave: "You should also leave with a written list of systems you will stop paying for, if any, and the name of the person inside your organisation who owns the setup after we leave.",
    notDo: "We will not lock you into a tool because it is fashionable. We will not leave an admin password only we know. We will not call a demo a go-live.",
    faqs: [
      {
        q: "Do you build custom software from scratch?",
        a: "Only when a tool you can run does not already exist. Most briefs are process, configuration, connection and training. Custom build is a written decision, not the default.",
      },
      {
        q: "Will our data leave the country?",
        a: "That depends on the tool and your rules. We name where data sits before anything is switched on. We will not hide a cloud location in small print.",
      },
      {
        q: "Can this cover more than one country office?",
        a: "Yes. That is often the point. Two offices that cannot see the same number is a common brief. We design for the weakest connection, not only the head office.",
      },
      {
        q: "Do you provide helpdesk forever?",
        a: "We stay through go-live and the first weeks. Ongoing helpdesk, if you need it, is a separate written scope. The aim is that your people can run the system.",
      },
    ],
  },
  "Climate & Environmental sustainability": {
    essay: [
      "Many organisations in East Africa have adopted a climate or environment goal and then stalled on the first year of work. A target without owners, a budget and a report someone will read is not a programme yet. This page turns that goal into actions you can staff this year.",
      "We look at how you already operate: sites, energy, waste, land, transport, suppliers, and the rules a funder or a board has already set. We do not begin with a global template that ignores the plant, the farm, the fleet or the office you actually run.",
      "The first useful output is a plan for month one, not a 2050 pathway that nobody owns. Who does the work, what it costs, how you will show progress, and what you will not pretend to measure. Language a board or a funder can reuse is part of the same job.",
      "We work with operators, public programmes and companies that must report, reduce risk, or simply stop treating environment as a separate document on a shelf. Partners through the Netherlands desk matter when a European standard, buyer or funder is in the brief. The work still has to hold in Kampala, Kigali, Bujumbura or the field site.",
      "Impact Assessment is the sister page when you need evidence of what already changed. Water, Energy and Mineral Resources is the sister page when the work is a resource programme, not only a climate target. Consultancy is where you start if you cannot yet name which of those it is.",
      "We will not write a climate plan that cannot be funded or staffed. We will not promise a certification we do not control. Progress should be something a funder can read, not a PDF that wins an award and then sits unused.",
    ],
    practice: [
      "Review operations, sites and existing targets, policies or funder requirements.",
      "Name climate and environment risk in the language of your actual work, not only in tonnes.",
      "Set first-year actions with owners, cost and a report format someone will use.",
      "Build a simple baseline so next year's claim can be compared to something.",
      "Coordinate partners who must deliver, including local operators and, when needed, European desks.",
      "Stay while the first actions run, not only while the plan is written.",
      "Tell you when a study (Impact Assessment) or a resource programme should lead instead.",
    ],
    timing: [
      "A first-year action plan can often be scoped in weeks once we have seen how you operate. A full programme with baseline, reporting and delivery support takes longer. We will not invent a twelve-week slogan before we know whether you have data, sites or only a board resolution.",
      "The first conversation names whether this is a target with no work, a reporting duty, or an operational risk. Paid scope starts when that is written down.",
      "Certification, carbon credits and ratings are not things we can promise. If a standard is required, we will say who actually issues it and what your team must still do.",
    ],
    looksLike: [
      "A buyer in Europe who asked for environment data your factory cannot produce.",
      "A city or utility with a climate pledge and no budget line for the first actions.",
      "A farm, fleet or site that knows the risk and has no owner for waste, energy or land.",
    ],
    process: [
      "You send any target, policy or funder text you already have, plus a plain view of operations: sites, energy, waste, land, transport.",
      "We review how you actually operate and where climate and environment risk sits.",
      "We name what can be done in the first year, by whom, and at what cost.",
      "We set a baseline and a report format a board or funder can read.",
      "We stay while the first actions are delivered and the first report is used.",
      "We agree what happens next: more delivery, an impact study, or a resource programme page.",
    ],
    leave: "You should leave able to explain month one to a board without us in the room: the action, the owner, the cost, and how you will know it happened.",
    notDo: "We will not sell a net-zero poster as a programme. We will not hide the difference between a pledge, a plan and a measured result.",
    faqs: [
      {
        q: "Is this only for large emitters?",
        a: "No. It is for organisations that have a goal and no first year of work. Size matters less than whether we can be useful.",
      },
      {
        q: "Do you sell carbon credits?",
        a: "No. If credits or a standard are part of your brief, we will say who issues them and what you still have to prove. We do not sell a certificate we do not control.",
      },
      {
        q: "Can this include community or land issues?",
        a: "When they are part of how you operate, yes. A climate plan that ignores land and people will not last in this region. We hold them in the same brief.",
      },
      {
        q: "Do you write ESG reports?",
        a: "We write reporting someone will use. If a named ESG format is required, we will follow it only where it matches the work. A report with no owner is not this page.",
      },
    ],
  },
  "Finance & Banking": {
    essay: [
      "This page is for the moment money is the constraint. You want to grow, raise capital, tighten how cash is controlled, or walk into a bank with a file someone can actually read. Management numbers exist in three versions. A growth plan cannot be explained as cash, timing and risk. A relationship with a bank has gone quiet because the file was incomplete.",
      "MAT77 does not lend. We put the numbers, the story and the relationships in one place so a lender, an investor or a board can follow your position without a translator sitting next to you. We work with the accounts and people you already have. We do not replace your accountant. We do not invent a department you cannot staff.",
      "East African businesses and programmes often have the work, the customers and the need - and a file that does not survive the first serious question. We prepare that file: structure, cash, risk, what the money is for, and who signs off. Introductions to banks or partners, including through the Netherlands desk when that route is real, sit next to the file. The decision remains theirs.",
      "Controls matter as much as the raise. If the next report will start from zero, the raise will not hold. We strengthen the way numbers are produced so the story does not collapse after the meeting.",
      "Real Estate is the sister page when the asset is land or buildings. Insurance is the sister page when the gap is cover rather than capital. Consultancy is where you start if you cannot yet say which of those it is.",
      "We will not promise a loan, an investment or a rate we do not control. We will not hide fees inside a pack of slides. You should be able to explain the numbers the next morning.",
    ],
    practice: [
      "Put current numbers and the story behind them in one file a third party can read.",
      "Name the gap: working capital, structure, reporting, or a relationship that is not there.",
      "Prepare the conversation for a bank, lender, investor or board, including what they will ask next.",
      "Introduce banking or partner conversations where we have a real route, including the Netherlands desk when it applies.",
      "Strengthen controls so the next report does not start from zero.",
      "Work with your accountant and finance lead, not around them.",
      "Write down what we cannot promise: the loan, the rate, the investor yes.",
    ],
    timing: [
      "A file that is merely messy can often be brought into one story in weeks. A raise, a restructure or a new banking relationship takes as long as the other party takes. We control the quality of your file, not their decision.",
      "The first conversation is to see whether the block is numbers, story, relationships, or all three. Paid work starts with a written scope.",
      "We do not charge success fees that we hide. If an introduction is part of the work, you will know who is paid by whom.",
    ],
    looksLike: [
      "A profitable operation that cannot show cash in a form a bank will accept.",
      "A programme that must co-finance and has no one version of the budget.",
      "Shareholders who disagree because each has a different profit number.",
    ],
    process: [
      "You share recent accounts or management numbers, even if they are incomplete, and the next step you want money to support.",
      "We put the current position in one place and name the gaps: cash, structure, reporting, or relationships.",
      "We prepare the file and the conversation, including who inside your organisation must sign off.",
      "We support the meetings with banks, lenders or investors you choose, without pretending we control the outcome.",
      "We strengthen the way numbers are produced for the next cycle.",
      "We hand you a position you can brief, and a named next conversation if one remains.",
    ],
    leave: "You should also leave with a list of questions a bank will still ask, so you are not surprised in the room. Surprises are what kill files.",
    notDo: "We will not dress a weak position as a strong one. We will not shop a file we have not read. We will not take a cut of a loan we did not make.",
    faqs: [
      {
        q: "Do you lend money?",
        a: "No. We help you structure the file and the relationships. The bank or investor makes their own decision.",
      },
      {
        q: "Can a family office use this?",
        a: "Yes, when property, a company or a programme needs a commercial view of money. Real Estate is the sister page if the asset is land or buildings.",
      },
      {
        q: "Do you have a bank that always says yes?",
        a: "No honest firm has that. We prepare you and, where we have a real route, we make an introduction. The yes or no is theirs.",
      },
      {
        q: "What if our books are two years behind?",
        a: "Say so in the first note. Catching up the file is often the first piece of work. Pretending they are current is how meetings fail.",
      },
    ],
  },
  "Insurance services": {
    essay: [
      "Insurance is only useful if it matches what you do. A generic package written for another market, with silent exclusions, is not protection. This page is for operators, manufacturers, project sponsors and offices in East Africa who need cover that fits sites, vehicles, cargo, staff and contracts as they actually run.",
      "We review how the organisation operates. We name the risks in plain language: people, assets, cargo, sites, liability. We compare that with what you already have. Then we help you place cover with partners who understand the region, including names visitors already see on our partners page when that is the right route.",
      "Leadership should be able to explain what is covered and what is not without an underwriter in the room. When something goes wrong at 6 a.m., documents should be findable. That is part of the same job as placing the policy.",
      "We are not the insurer. The policy is with the insurer. We stay so the file is usable: what was placed, what was excluded, who to call, and how a claim is opened. A claim outcome is not something we can guarantee.",
      "This page is for organisations. Travel cover for students sits in Wing South North. Finance is the sister page when the block is capital rather than cover. Real Estate is the sister page when the risk is a property decision.",
      "We will not pretend every risk can be insured. We will not hide exclusions in small print. If a risk cannot be placed, you should hear that in the meeting, not after the incident.",
    ],
    practice: [
      "Walk through how you operate: sites, vehicles, staff, cargo, contracts, and any recent incident.",
      "Translate those operations into risks a board can understand.",
      "Compare current policies with the real work, including exclusions.",
      "Place cover with partners who understand East Africa, with you seeing who is who.",
      "Keep claim documents in a form someone can find under pressure.",
      "Brief leadership on what is protected, what is not, and who to call.",
      "Review after a change in operations - a new site, a new fleet, a new contract - so cover does not go stale.",
    ],
    timing: [
      "A gap review of existing policies can be done once we have the documents and a plain description of operations. Placing new cover follows the insurer's timeline, not ours. We will not promise a binding date we do not control.",
      "The first conversation is to see whether you have a policy that does not fit, no policy, or a claim problem. Paid advisory work is written down before we place anything.",
      "Premiums are paid to the insurer. Our advisory fee is separate and visible. We will not hide a commission story.",
    ],
    looksLike: [
      "A contractor on site with no evidence of cover the project sponsor can show a board.",
      "Cargo moving on a corridor that the policy never named.",
      "A growing staff headcount still sitting on a policy written for ten people.",
    ],
    process: [
      "You describe how you operate and send current policies, if you have them, plus any recent incident or near-miss.",
      "We name the risks in plain language and compare them with what is already placed.",
      "We show the gaps, including exclusions that matter, in language leadership can reuse.",
      "We help you place cover with partners, with the policy remaining with the insurer.",
      "We set a claim file: documents, contacts, and who does what.",
      "We review when operations change, so the policy does not quietly stop matching the work.",
    ],
    leave: "You should leave able to tell a board, in two minutes, what is covered, what is not, and who picks up the phone. If you cannot, we have not finished.",
    notDo: "We will not tell you a claim is certain. We will not bind cover we cannot bind. We will not treat a student travel policy as this page.",
    faqs: [
      {
        q: "Are you an insurer?",
        a: "We help you understand risk and place cover with partners. The policy is with the insurer. We stay so the file is usable when it matters.",
      },
      {
        q: "Does this cover students travelling?",
        a: "Travel and arrival for study sit in Wing South North. This page is for organisations. If both apply, write both in the message.",
      },
      {
        q: "Can you work with a policy we already have?",
        a: "Yes. The first useful hour is often to read what you already bought. Replacing it is a decision, not the default.",
      },
      {
        q: "What if a claim is already open?",
        a: "Bring the file. We help you work with the insurer. We cannot take over their decision. You will know who does what.",
      },
    ],
  },
  "Water, Energy and Mineral Resources": {
    essay: [
      "Water, power and minerals are planned as if they were only a technical file, or only a political file, or only a commercial file. In East Africa they are all three at once. This page is for programmes where a resource has to be planned so it can be financed, delivered and kept running. A slide that cannot survive the field is not a plan.",
      "We hold the resource, the people who must live with it, and the money that has to last in one brief. Technical care and local reality sit in the same conversation. You should be able to explain the next actions to a funder and to someone who works at the site.",
      "Typical work includes sequence of partners, licences and studies that already exist, community conversations that have started or stalled, and the question of who maintains the result after the ceremony. Engineering is the sister page when specialists must be coordinated against a commercial purpose. Infrastructure is the sister page when the asset is a networked public work. Climate is the sister page when the driver is a target rather than a resource programme.",
      "We work with public programmes, operators and sponsors. We do not replace the government or the operator. We do not promise a licence or a resource result we do not control. We plan, coordinate and stay useful in the field.",
      "The Netherlands desk matters when European finance, standards or partners sit in the brief. The work still has to hold at the borehole, the plant, the concession or the district office.",
      "If design, money and local conditions split into three files, the programme will stall. This page exists to keep them together.",
    ],
    practice: [
      "Set the brief: the resource, the users, the money, and who must agree.",
      "Read licences, studies and community conversations that already exist, including the ones that stalled.",
      "Plan partners and a sequence of work that can actually be staffed.",
      "Keep delivery oversight tied to the original purpose, including maintenance.",
      "Write next actions in language operators and communities can reuse.",
      "Coordinate with Engineering or Infrastructure when those pages should lead part of the work.",
      "Name what we cannot promise: the licence, the resource result, the political yes.",
    ],
    timing: [
      "A programme path can be sketched once we know the resource, the location and who is paying. Delivery runs on the calendar of licences, seasons, access and partners - not on a workshop date.",
      "The first conversation is to see whether this is water, energy, minerals, or a mix, and whether infrastructure or engineering should sit in front. Paid scope is written before field work is billed as a project.",
      "We will not quote a construction finish date. We are not the contractor and we are not the licensing authority.",
    ],
    looksLike: [
      "A hydropower or solar file that treats community and grid as two different projects.",
      "A water scheme with pumps and no owner for spare parts.",
      "A mineral brief that has a study and no sequence anyone will staff this year.",
    ],
    process: [
      "You name the resource and the location, even if the map is still rough, and who is paying and who must live with the result.",
      "We collect licences, studies and conversations already started, and the constraint: water, power, access, or politics.",
      "We set a programme path: partners, sequence, money, and who maintains it.",
      "We keep oversight while delivery starts, tied to the original purpose.",
      "We hand over in language the operator and the community can reuse.",
      "We tell you which sister page to open if the block has become a road, a plant design, or a climate target.",
    ],
    leave: "You should leave with a sequence of work that can be funded and a set of next actions that hold in the field, not only in a capital city office.",
    notDo: "We will not treat the commercial case and the local reality as two separate files. We will not promise a licence, a resource find, or a political clearance.",
    faqs: [
      {
        q: "Is this only mining?",
        a: "No. Water, energy and minerals sit on the same page because the planning problem is the same: a resource, a community, and money that has to last.",
      },
      {
        q: "Do you replace the engineer?",
        a: "No. We connect the technical work to the brief. Open Engineering when specialists must be coordinated against a commercial purpose.",
      },
      {
        q: "Can you get us a licence?",
        a: "No. We help you plan the file and the sequence. The authority decides. Pretending otherwise is how programmes die.",
      },
      {
        q: "Do you work at the site?",
        a: "When the work needs it, yes. A plan that never leaves the city office is not this service.",
      },
    ],
  },
  "Industrialization & Manufacturing": {
    essay: [
      "Factories and industrial programmes fail in ordinary ways. The line stops and nobody owns the cause. A new product cannot be supplied because inbound materials arrive late. Quality rules exist in a manual and not on the floor. A plan on paper cannot become production people can staff. This page is for that work.",
      "MAT77 looks at how the plant actually runs, where delays and quality gaps sit, and how to get from a plan to production. The operators stay yours. The improvement has to survive after we leave. You should be able to walk the line with a visitor and explain how it is supposed to run.",
      "Supply chain readiness sits on this page when the delay is inbound or outbound around the plant. When the delay is the corridor itself - border, warehouse, last mile - Transport and Logistics should lead. When the gap is skills after the consultant leaves, Capacity Building should sit next to this page. Engineering sits next to it when specialists must match the brief.",
      "We work with factory owners, industrial programmes and sponsors in the region. We do not sell machines as a default. If a machine is required, that is a written decision with an owner, not a catalogue. We do not run the factory for you.",
      "East African manufacturing often sits between imported equipment, local labour, unreliable inbound times and quality rules copied from somewhere else. We start from the floor, not from the brochure.",
      "The Netherlands desk can matter for buyers, standards or partners. The line still has to run in your plant.",
    ],
    practice: [
      "Walk the line and the supply points with the people who run them.",
      "Name delays, quality gaps and ownership gaps in language operators and managers share.",
      "Set a path from plan to production that people can staff this year.",
      "Work on inbound and outbound around the plant when that is the delay.",
      "Train and hand over so the improvement does not live in a workshop.",
      "Refuse equipment you do not need, and write it down if a machine is actually required.",
      "Tell you when logistics, skills or engineering should take the next month.",
    ],
    timing: [
      "A plant diagnosis can start as soon as we can walk the floor and hear from operators, not only from management. Changing a line or a supply routine takes as long as your people and your inbound reality allow.",
      "The first conversation names whether the problem is the line, the supply, the quality system, or all three. Paid scope is written before we bill a programme.",
      "We do not take a cut of machinery sales. If a vendor is needed, you will see who is who.",
    ],
    looksLike: [
      "A line that only runs when a particular supervisor is present.",
      "Rejects that are recorded and never owned.",
      "A second shift that cannot start because materials never arrive in a reliable window.",
    ],
    process: [
      "You tell us what you make, or intend to make, where the plant sits, and the main delays you already know.",
      "We see how the line and the supply chain actually run today, including unofficial workarounds.",
      "We name delays, quality gaps and ownership gaps.",
      "We set a first set of changes with owners, and a path from plan to production.",
      "We train and hand over so operators can explain how the line should run.",
      "We review whether the improvement holds when we are not on site, then step back or open a sister page.",
    ],
    leave: "You should leave with a clearer operating picture, a first set of changes with owners, and a team that can explain the line to a visitor without calling us.",
    notDo: "We will not sell equipment you do not need. We will not write a factory plan that cannot be staffed or supplied. We will not take over as unofficial plant manager.",
    faqs: [
      {
        q: "Do you run the factory for us?",
        a: "No. We help you run it more clearly. The operators stay yours. Training is part of the same job.",
      },
      {
        q: "Can this include logistics?",
        a: "Yes when inbound or outbound movement around the plant is the delay. Open Transport and Logistics for the corridor itself.",
      },
      {
        q: "Do you certify quality systems?",
        a: "We help quality live on the floor. Formal certification, if you need it, is issued by the body that issues it. We will not pretend we are that body.",
      },
      {
        q: "Can this help a programme that is not yet a plant?",
        a: "Yes, when the question is how a plan becomes production. If there is no intended product or site, start with Consultancy.",
      },
    ],
  },
  "Infrastructure Development": {
    essay: [
      "Infrastructure fails when design, money and local conditions are treated as separate problems. A scheme has a design and no realistic money path. Stakeholders have never heard the same version of the purpose. A build starts before land, access or maintenance is settled. This page is for sponsors who need an asset that can be financed, built and kept running.",
      "MAT77 helps you plan so a funder, a contractor and the people who will use the asset can all follow the same story. Risks are named before the first contractor arrives, not after. Maintenance is part of the conversation from the start. An asset nobody can keep running is not a success.",
      "We plan, coordinate and oversee. We are not the contractor. Construction sits with contractors. The point of this page is that those pieces stay one brief: purpose, land, access, money, design, build, handover, maintain.",
      "If the question is investment, location and portfolio of buildings, open Real Estate. If the question is the technical design against a commercial purpose, open Engineering. Resource programmes sit on Water, Energy and Mineral Resources. We will tell you which page leads.",
      "We work with public bodies, private developers and sponsors in Uganda, Burundi, Rwanda and through international partners when the finance or the standard sits abroad. The asset still has to work for the people who use it here.",
      "We will not promise a build result we do not control. We will not treat a ribbon-cutting as handover.",
    ],
    practice: [
      "Plan against money, land, access and who must agree, before design is treated as finished.",
      "Name risks early: land, season, utilities, security, maintenance, politics.",
      "Coordinate design, finance and local stakeholders as one brief.",
      "Help you select and oversee contractors without pretending we are one of them.",
      "Keep the original purpose visible when the design starts to grow.",
      "Stay through delivery oversight and handover, including who maintains the asset.",
      "Write a case a funder can follow without a second translator.",
    ],
    timing: [
      "Planning and risk naming can start as soon as the asset and the location are known. Construction follows contractors, seasons and money - calendars we can help you manage, not invent.",
      "The first conversation is to see whether this is infrastructure, real estate, engineering, or a resource programme. Paid programme support is written down before we sit in a procurement as if we were already contracted.",
      "We do not bid as a contractor on the same job we oversee. You will know which hat we are wearing.",
    ],
    looksLike: [
      "A road, water or energy asset with a design and no maintenance budget.",
      "A public-private file where each side tells a different purpose.",
      "A site that started earthworks before access and land were actually settled.",
    ],
    process: [
      "You name the asset you want built or restored, where it sits, who uses it, and who is paying and who will maintain it.",
      "We collect any design, cost or land document you already have.",
      "We plan against money, land, access and agreement, and we name risks before contractors arrive.",
      "We coordinate design, finance and local stakeholders as one brief.",
      "We stay through delivery oversight and handover.",
      "We leave you with a path that can be explained to a funder and a contractor, with maintenance in the same conversation.",
    ],
    leave: "You should leave able to brief a funder and a contractor with the same story, including what would stop the project and who maintains it afterwards.",
    notDo: "We will not treat design, money and local conditions as three separate files. We will not promise a build result we do not control. We will not hide that we are not the contractor.",
    faqs: [
      {
        q: "Do you construct?",
        a: "We plan, coordinate and oversee. Construction is with contractors. The point of this page is that those pieces stay one brief.",
      },
      {
        q: "Is a building a real estate job or infrastructure?",
        a: "If the question is investment, location and portfolio, open Real Estate. If the question is a public or networked asset that must be financed and maintained, stay here.",
      },
      {
        q: "Can you write the tender?",
        a: "We can help you keep the purpose and the risks in the tender. Formal procurement rules are yours to follow. We will not pretend we are the procuring entity.",
      },
      {
        q: "Do you bring finance?",
        a: "We help you make a case a funder can follow, and we use real routes when they exist. We do not control the money. Finance & Banking is the sister page if structure is the block.",
      },
    ],
  },
  "Transport and Logistics": {
    essay: [
      "Transport and logistics across East Africa depend on routes, operators, paperwork and follow-through. Cargo waits at a border while nobody owns the document that is missing. A factory cannot plan production because inbound materials have no reliable time. A passenger or staff movement is booked as three separate problems: visa, flight, last mile. This page is for teams who are tired of delays with no named owner.",
      "We look at the whole corridor: origin, border, warehouse, last mile. We make it clear who is responsible when a load sits. You should be able to see the next delay before it becomes a rumour. Paperwork, operators and routes sit in the same plan. Treating them as hobbies is how time disappears.",
      "We do not own trucks. We design the chain and help you choose operators. Accountability is the product. Tracking tools are chosen only if staff will use them. The corridor is the work, not a gadget.",
      "If the delay is inside the factory, open Industrialization & Manufacturing. If the risk is cargo cover, open Insurance services. Student travel sits in Wing South North under Travel Arrangements. We will tell you if both apply.",
      "The region’s corridors are specific: what stalls in one country is not what stalls in another. We plan against the route you actually use, not a textbook supply chain.",
      "We will not pretend one warehouse solves a corridor. We will not hide who is responsible when a load sits.",
    ],
    practice: [
      "Map the corridor as a whole: origin, border, warehouse, last mile, and the documents at each step.",
      "See where time and money are lost, and who currently owns that step - including when the honest answer is nobody.",
      "Choose operators and paperwork that match the real route.",
      "Set measures so the next delay has a name, not a rumour.",
      "Connect factory inbound and outbound to the corridor when that is the delay.",
      "Use tracking or tools only if staff will actually run them.",
      "Hand you a chain you can explain to a customer, a plant manager or a board.",
    ],
    timing: [
      "A corridor map and an ownership picture can be produced once we know what moves, from where to where, and how often. Changing operators and paperwork follows contracts and the calendar of the route.",
      "The first conversation is to see whether this is cargo, people, or both, and whether the factory or the corridor is the real delay. Paid work is written down before we redesign a chain.",
      "We do not mark up freight in the dark. If we help you book, you see the cost. Operator contracts are yours.",
    ],
    looksLike: [
      "A bond or transit document that always appears after the truck has already queued.",
      "A last-mile that was never in the price the customer heard.",
      "Staff or visitors moving between Kampala, Kigali and Bujumbura as three unconnected bookings.",
    ],
    process: [
      "You tell us what moves, from where to where, how often, how urgent, who you already use, and where they fail.",
      "We map the corridor as a whole, including the documents that usually stall the load.",
      "We name lost time and money, and who owns each step today.",
      "We agree operators, paperwork and measures that match the real route.",
      "We help you put that chain into use, including simple reporting if staff will use it.",
      "We review delays with names, then step back or open manufacturing, insurance or student travel if that is the real next page.",
    ],
    leave: "You should leave with a chain you can explain, operators with a job description, and a way to see the next delay before it becomes a story.",
    notDo: "We will not pretend one warehouse solves a corridor. We will not hide who is responsible when a load sits. We will not sell a tracking app as a replacement for ownership.",
    faqs: [
      {
        q: "Do you own trucks?",
        a: "No. We design the chain and help you choose operators. Accountability is the product.",
      },
      {
        q: "Can this help a factory?",
        a: "Yes, when inbound materials or outbound goods are the delay. Open Industrialization if the line itself is the problem.",
      },
      {
        q: "Do you clear customs?",
        a: "We design the paperwork and the ownership. Licensed clearing sits with licensed agents. You will know who is who.",
      },
      {
        q: "Can you guarantee a transit time?",
        a: "No. We can name the delays and the owners. Corridors have weather, queues and documents we do not control. Honest measures beat fake guarantees.",
      },
    ],
  },
  "Real Estate": {
    essay: [
      "MAT77 looks at property as a business decision, not a brochure. Location, partners, cost, title, use and whether the plan will still hold after construction starts all sit in one conversation. A pretty rendering is not a case. A case is something a board, a family office or a lender can reuse the next morning.",
      "This page covers three kinds of work. Development advisory is for a site or a scheme that still has to be planned. Investment analysis is for a purchase or a partnership that still has to be justified. Portfolio review is for assets you already hold and need to explain: keep, improve, lease, or sell.",
      "We support organisations and private clients who are buying, developing, holding or disposing of land and buildings in East Africa, with a route to European partners when the brief needs that desk. Parents and family offices are welcome in the first meeting. Property is often a family decision. The same language should work for the person who pays and the person who will occupy.",
      "We do not sell houses or run an agency. Listing and agency, if needed, sit with partners. You will know who is who. We do not promise a price, a permit, a tenant or a construction result we do not control. Formal valuation, if a lender requires it, sits with a valuer.",
      "Infrastructure is the sister page when the asset is a public or networked work. Finance is the sister page when the block is capital structure rather than the building. Engineering sits next to both when specialists must be briefed against the commercial purpose.",
      "A paid scope starts only when it is written down: what we will do, what you will do, and what we cannot promise. We stay through the first stages of delivery or handover so the file does not die at the workshop.",
    ],
    practice: [
      "Name the decision: buy, develop, hold, lease, partner, or sell - and who must agree.",
      "Test location, use, title, cost, partners and the market the asset must live in.",
      "Write a case a board or family can brief, including what would make you walk away.",
      "Coordinate design, commercial partners and delivery so the original purpose does not drift.",
      "Review a portfolio you already hold: keep, improve, let, or sell, in language everyone can share.",
      "Sit with family offices and parents when the decision is a family decision.",
      "Hand the file to valuers, agents or contractors when those hats are required, without hiding who is who.",
    ],
    timing: [
      "A first view of a site or a purchase can start from a plot number and a question. A full case takes as long as title, access, cost and the people who must agree. Construction and letting sit on other people’s calendars.",
      "The first meeting is to name the decision and the constraint. Paid advisory work is written down before we act as if we were already on a development team.",
      "We do not earn a hidden agency commission on this page. If an agent is needed, that is a separate, visible relationship.",
    ],
    looksLike: [
      "A diaspora family holding land in Kampala, Kigali or Bujumbura with no shared story of what to do next.",
      "A developer with a rendering and no title or access that would survive a lender.",
      "An organisation occupying space it does not understand as cost, risk or alternative use.",
    ],
    process: [
      "You name the asset or the location, even if you only have a plot number, and what you want the property to do: occupy, let, operate, hold, or sell.",
      "You bring any title, survey, design, offer or accounts you already have, and the money constraint: equity, debt, partner, or a budget band.",
      "We test location, use, title, cost, partners and the market, including who else must live with the decision.",
      "We write a case a board or family can brief, including the walk-away conditions.",
      "We coordinate design, commercial partners and early delivery so the purpose does not drift.",
      "We stay through the first stages of delivery or handover, then name the next hat: finance, infrastructure, engineering, or an agent.",
    ],
    leave: "You should leave with a written view of the case: what the property is, what it will cost, what has to be true for the plan to hold, and what happens next if you say yes. You should be able to brief it without us in the room.",
    notDo: "We will not sell a brochure as analysis. We will not promise a price, a permit, a tenant or a construction result we do not control. We will not hide who is the agent, the valuer or the contractor.",
    faqs: [
      {
        q: "Do you sell houses or run an agency?",
        a: "No. This is advisory. We help you decide and stay through the work. Listing and agency, if needed, sit with partners. You will know who is who.",
      },
      {
        q: "We already own the land. Is this still the right page?",
        a: "Yes. Portfolio review and development advisory both start from land you already hold. Bring the title and the question. We will tell you if infrastructure or engineering should lead.",
      },
      {
        q: "Can a family sit in the first meeting?",
        a: "Yes. Property decisions are often family decisions. Costs, risk and the next step are easier when the people who will pay and the people who will occupy hear the same language.",
      },
      {
        q: "Do you manage tenants?",
        a: "This page is advisory. Day-to-day management, if needed, sits with operators. We help you decide; we do not hide who does the next job.",
      },
    ],
  },
  Engineering: {
    essay: [
      "Engineering work is strongest when it sits next to commercial and operating decisions. Too often the design grows after the budget was set, specialists were never given the same purpose, and handover only the consultant can operate. This page is for sponsors and operators whose technical work has drifted from the brief, or who need specialists coordinated without losing the original purpose.",
      "MAT77 coordinates specialists so the solution can be built, operated and maintained. We help you brief the technical team, review designs, and keep delivery aligned with the original purpose. A non-engineer should still understand what the asset is for. A design that cannot be staffed or paid for is a failed brief.",
      "We are not only a design firm. Licensed specialists stamp specialist work. We keep the brief and the coordination so the purpose does not get lost between them. Infrastructure is the programme that must be financed and maintained. Engineering is the technical work inside that programme. Real Estate is the property decision. We will tell you which page leads.",
      "We work across water, energy, industry, buildings and related systems when the commercial purpose is clear. We bring the right disciplines to the table rather than stretching one engineer into every hat.",
      "The Netherlands desk can matter for specialist partners. The brief still has to be operable in East Africa: skills, spare parts, power, and who will run it after handover.",
      "We stay through delivery so the design does not quietly become something else.",
    ],
    practice: [
      "Write the brief in language specialists and a board can both use.",
      "Bring the right disciplines to the table, rather than one person pretending to be all of them.",
      "Review design against cost, operations and maintenance.",
      "Keep purpose visible when the drawing starts to grow.",
      "Coordinate through delivery so handover can be operated by your people.",
      "Work with licensed specialists for stamps and statutory work, without hiding who is who.",
      "Tell you when infrastructure or real estate should lead the programme around the technical work.",
    ],
    timing: [
      "A brief and a design review can start as soon as you can say what the asset or system must do. Detailed design and delivery follow the specialists and the site, not a slogan.",
      "The first conversation is to see whether this is engineering, infrastructure, or a property decision. Paid coordination is written down before we sit as if we were the designer of record.",
      "Statutory stamps sit with licensed people. Our time is coordination, review and keeping the purpose. Those fees are separate and visible.",
    ],
    looksLike: [
      "A drawing set that no longer matches the budget anyone approved.",
      "Civil, electrical and process teams who have never been given the same operating story.",
      "A plant or building that only the visiting engineer can restart.",
    ],
    process: [
      "You tell us what the asset or system must do, and share any design or specification you already have.",
      "You name who will operate it after handover, and the constraint: cost, skills, or time.",
      "We write the brief in language specialists and a board can both use.",
      "We bring the right disciplines in, and review design against cost, operations and maintenance.",
      "We stay through delivery so the purpose does not drift.",
      "We hand over a technical path with owners for design, build and run, that a non-engineer can still explain.",
    ],
    leave: "You should leave with a technical path tied to the brief, with owners for design, build and run. The next morning, a non-engineer should still understand the purpose.",
    notDo: "We will not treat engineering as a separate island. A design that cannot be staffed or paid for is a failed brief. We will not stamp work we are not licensed to stamp.",
    faqs: [
      {
        q: "Are you a design firm?",
        a: "We coordinate and review so the design answers the brief. Specialists still do specialist work. The point is that the brief stays one document.",
      },
      {
        q: "Infrastructure or engineering?",
        a: "Infrastructure is the programme that must be financed and maintained. Engineering is the technical work inside that programme. We will tell you which page leads.",
      },
      {
        q: "Will you stamp drawings?",
        a: "Licensed specialists stamp specialist work. We keep the brief and the coordination. The point is that the purpose does not get lost between them.",
      },
      {
        q: "Can you work with our existing engineer?",
        a: "Yes. Bring them into the brief. We will not duplicate a live design contract. Coordination is often the missing piece.",
      },
    ],
  },
  "Capacity Building": {
    essay: [
      "A project is not finished if only the consultants understand it. This page is for the moment the work only lives in someone else's head. Managers cannot explain it to their own staff. A manual nobody opens was not written for real jobs. If the team cannot run, explain and improve the work next month, the project is not finished.",
      "MAT77 designs training and coaching around the work people actually do. We build capability inside your team so programmes do not collapse when outside support steps back. You get people who can run the process, explain it, and improve it. A workshop that ends when the room empties is not this service.",
      "The test is simple. If we do not come back, does it still run? Training, coaching and handover sit together. The classroom is only one tool. Leaders and operators should hear the same language.",
      "This page often follows Consultancy, IT & Digitalization, manufacturing or a sector programme. If you still need the problem named, start with Consultancy. If the tool is the issue, open IT & Digitalization. Capacity building is how the plan stays in the organisation.",
      "We work with operators, managers and the people who must explain the work to a board. We do not sell a generic curriculum. We match training to real jobs in your offices and sites in East Africa, and we can work at a distance when the team is split.",
      "A certificate, if useful, is not the product. People who can run the process are the product.",
    ],
    practice: [
      "Match training to real jobs, not a generic curriculum copied from another country.",
      "Coach leaders and operators in the same language so the story does not split.",
      "Hand over the process in a form the team can reuse without us.",
      "Sit with people after the workshop for the first weeks of live use.",
      "Rewrite manuals that nobody opens so they match the actual screens, forms and floors.",
      "Name who owns the process when the outside team steps back.",
      "Measure success as 'does it still run', not as attendance sheets.",
    ],
    timing: [
      "A training design can start as soon as you can name the work people must do after we leave. Delivery follows the calendar of the people who must attend - including field staff, not only head office.",
      "The first conversation is to see whether this is training, coaching, handover, or all three, and whether it sits after another MAT77 service. Paid work is written down before we book rooms.",
      "We do not sell certificates as the product. If an external certificate is required, we will say who issues it.",
    ],
    looksLike: [
      "A donor-funded training week that nobody can apply on Monday.",
      "A new software go-live with no operators who were in the design room.",
      "A succession problem: one person holds the process and is about to leave.",
    ],
    process: [
      "You name the work people must be able to do after we leave, who will attend, and who will own the process.",
      "You share any current manual or system they already ignore, and when the outside team is supposed to step back.",
      "We design training and coaching against those jobs.",
      "We run it with leaders and operators in the same language.",
      "We hand over the process and stay for the first weeks of use.",
      "We check whether it still runs without us, then close or extend in writing.",
    ],
    leave: "You should leave with people who can run, explain and improve the work, and a named owner inside your organisation. If we do not come back next month, it should still run.",
    notDo: "We will not count a workshop as delivery. Training that ends when the room empties is not this service. We will not pretend attendance is competence.",
    faqs: [
      {
        q: "Is this only classroom training?",
        a: "No. It is training, coaching and handover against real jobs. The classroom is only one tool.",
      },
      {
        q: "Can this sit after consultancy?",
        a: "Yes. Many briefs start with a plan and fail at handover. Capacity building is how the plan stays in the organisation.",
      },
      {
        q: "Is this a certificate course?",
        a: "It is training, coaching and handover against your work. A certificate, if useful, is not the product. People who can run the process are the product.",
      },
      {
        q: "Can you train in more than one office?",
        a: "Yes. Split teams are a common brief. The language has to be the same in each office, including the field.",
      },
    ],
  },
  "Impact Assessment": {
    essay: [
      "Funders, boards and programmes ask for results and receive a document nobody can brief. Activity reports exist and no baseline exists. A board must decide whether to continue, change or stop, and the study only the author understands. This page is for evidence someone can act on.",
      "MAT77 assesses impact with methods that stand up to funders, boards and regulators - and writes the findings so someone can act on them. We look at what changed, for whom, and what that means for the next decision. Every main finding should have an owner. If a report cannot be used the next morning, we have not finished.",
      "We write so a board or a funder can reuse the language without us in the room. Honest evidence can say that something did not work. That is still useful if it tells you what to do next. We will not promise a positive result, a rating, or a funder decision we do not control.",
      "Climate is the programme. Impact assessment is the evidence. Open both if you need a plan and a study. Research & Development is for a question that must become a pilot, not only a report. Consultancy is where you start if you cannot yet name the question.",
      "We work with social, economic and environmental questions as the brief requires. We use the data you already have and we say when you do not have enough to support a claim. A study that invents certainty is worse than a short honest baseline.",
      "Time depends on the question and the data you already have. The first conversation is to name a realistic window, not to guess a slogan.",
    ],
    practice: [
      "Set the question and the baseline before anyone claims a result.",
      "Measure what changed, for whom, and at what cost, with methods you can defend.",
      "Use existing monitoring data where it is honest, and say where it is not.",
      "Write findings in language a board or funder can reuse.",
      "Tie every main finding to a next decision and an owner.",
      "Present the study so a person who was not in the research team can brief it.",
      "Say clearly when the data cannot support the claim someone hoped to make.",
    ],
    timing: [
      "A realistic window depends on the question, the geography, and whether a baseline already exists. We will not promise a four-week impact study of a five-year programme.",
      "The first conversation names the decision the evidence is supposed to support. Paid work starts when the question, the methods and the limits are written down.",
      "We do not sell a guaranteed 'positive impact' stamp. If a funder requires a named method, we will say whether we can run it honestly.",
    ],
    looksLike: [
      "A mid-term review that only restates activities.",
      "A climate or livelihoods claim with no baseline year.",
      "A board pack that cannot answer 'so what should we do'.",
    ],
    process: [
      "You name the programme or investment you want judged, and what a funder or board has already asked for.",
      "You share any baseline, monitoring data or previous study, and the decision the evidence is supposed to support.",
      "We set the question, the methods and the limits in writing.",
      "We measure what changed, for whom, and at what cost.",
      "We write findings with owners and next decisions.",
      "We hand you a report someone can act on, including findings that are uncomfortable.",
    ],
    leave: "You should leave with a report someone can act on: what changed, for whom, and what to do next. If a finding has no owner, we have not finished.",
    notDo: "We will not write evidence that cannot be used. We will not promise a rating or a funder decision we do not control. We will not hide a negative finding to keep a client comfortable.",
    faqs: [
      {
        q: "Is this the same as climate work?",
        a: "Climate is the programme. Impact assessment is the evidence. Open both if you need a plan and a study. We will set the order.",
      },
      {
        q: "How long does a study take?",
        a: "It depends on the question and the data you already have. The first conversation is to name a realistic window, not to guess a slogan.",
      },
      {
        q: "Can you guarantee a positive result?",
        a: "No. Honest evidence can say that something did not work. That is still useful if it tells you what to do next.",
      },
      {
        q: "Do you only work to donor templates?",
        a: "We will follow a required format when it is required. We still write so a human can brief it. A template that nobody can use is not finished work.",
      },
    ],
  },
  "Research & Development (R&D)": {
    essay: [
      "Research only creates value when it can leave the lab. A company has a question and no path to a trial. A lab result has no operator who will take it. A partnership conversation never became a pilot. This page is for a question that must leave the folder.",
      "MAT77 helps organisations turn questions into prototypes, pilots and partnerships with universities and specialists. We keep the work tied to an operating need, so the output has a home. You get a path from insight to something your team can test and use. If only the researcher understands the output, we have failed.",
      "Universities and labs are partners when they add value. They are not the only client. Companies and programmes use this page when a question must become a pilot. Intellectual property is written in the scope before paid work starts. We will not hide it in a handshake.",
      "We do not run a laboratory of our own as the product. We design the path and the partnerships. Labs and universities do laboratory work. The point is that the output has an owner in your organisation.",
      "If you need evidence of what already changed, open Impact Assessment. If you need a digital tool staff will use, open IT & Digitalization. If the problem is still being named, start with Consultancy.",
      "A paper with no home in the operation is decoration. We will not treat research as decoration.",
    ],
    practice: [
      "Frame the operating need in one paragraph before methods are chosen.",
      "Design the research, pilot or prototype against that need.",
      "Find university, lab or specialist partners when they add value, including routes through the Netherlands desk when that is real.",
      "Write intellectual property, data and ownership before paid work starts.",
      "Hand the output to a named owner who can test and run it.",
      "Stop a study that cannot land in the operation, rather than stretching it into a paper nobody will use.",
      "Connect to digital, impact or consultancy pages when those should lead.",
    ],
    timing: [
      "Framing the question and the owner can be a short first phase. A pilot follows the lab, the regulator, the season or the plant - calendars we will name honestly.",
      "The first conversation is to see whether this is research, a digital tool, or an impact study. Paid work starts when the question, the owner and the IP are written down.",
      "We do not take a hidden share of IP. If a share is part of a partnership, it is in the scope.",
    ],
    looksLike: [
      "A university memorandum of understanding that never became a trial.",
      "A prototype that only works when the researcher is in the room.",
      "A company that funded a study and cannot name who will run the result.",
    ],
    process: [
      "You bring the question you want answered, and where the answer must live: a product, a process, a policy.",
      "You share any work already done in a lab, a university, or a pilot, and who will own the result after the study.",
      "We frame the operating need and design the path: research, pilot or prototype.",
      "We bring partners when they add value, with IP and data written down.",
      "We run the path until there is something your team can test.",
      "We hand the output to the named owner, or we stop if it cannot land.",
    ],
    leave: "You should leave with a path from insight to something you can deploy, with a named owner. If only the researcher understands the output, we have failed.",
    notDo: "We will not treat research as decoration. A question with no home in the operation is not this service. We will not hide intellectual property in a handshake.",
    faqs: [
      {
        q: "Do you run a laboratory?",
        a: "We design the path and the partnerships. Labs and universities do laboratory work. The point is that the output has an owner in your organisation.",
      },
      {
        q: "Is this only for universities?",
        a: "No. Companies and programmes use it when a question must become a pilot. Universities are partners, not the only client.",
      },
      {
        q: "Who owns the intellectual property?",
        a: "That is written in the scope before paid work starts. We will not hide it in a handshake.",
      },
      {
        q: "Can students be part of the work?",
        a: "Sometimes, when a university partner is real and the owner in your organisation is still named. Students are not a substitute for an operator.",
      },
    ],
  },
}

export const southEssays: Record<string, Essay> = {
  "University Selection": {
    essay: [
      "Choosing a school is not the same as copying a ranking. A ranking is not a life plan. A shortlist is a list you can explain at home: stretch, fit, cost, and whether the programme matches the career you want. This is usually the first South North page if you do not yet have an offer.",
      "We help you compare programmes, entry requirements and living costs before you spend months on applications. We will tell you when a school is a stretch, a fit, or a poor use of the fee. The aim is a list you can defend to your family and to yourself.",
      "Students choosing a first degree or a master's, professionals who need a programme that still fits work and family, and parents who want the cost in one place all use this page. Parents can - and usually should - sit in the same conversation. Costs, documents and timing are easier when the people who will pay and the person who will travel hear the same next step.",
      "You do not need a destination country already. Bring the goal and the budget. We will tell you which countries and programmes are a realistic start. The Netherlands desk is one route, not the only one. We will say when another destination is wiser.",
      "If you already have a school in mind, bring it. We will test it against cost, entry rules and the career you want. If it holds, we move to applications. If it does not, we say so early - before fees and months are spent.",
      "Application Assistance comes next. Visa, travel, briefing and housing follow the offer. You can enter later if you already have an offer. We will tell you if you skipped a step that still matters.",
    ],
    practice: [
      "A first conversation on goals, results, budget, and who is travelling.",
      "Compare programmes against entry rules, cost, living, and the career you want - not only the brand name.",
      "Name stretch, fit and poor uses of the fee in language a parent can reuse.",
      "Build a shortlist you can explain at the kitchen table.",
      "Agree which applications to open first, and what documents to start gathering.",
      "Test a school you already love against the same honest checks.",
      "Point you to applications, visa, travel, briefing or housing when that step is next.",
    ],
    timing: [
      "The first conversation is to hear the goal, the results and the budget. It is not a paid application yet. A shortlist can often be formed once we have grades, a budget band and a sense of the career. Application seasons are not flexible; starting late is how files become careless.",
      "We do not charge you to hear a ranking as if it were advice. Paid work starts when we are actually comparing programmes and building the list with you.",
      "We will not promise an offer. Selection is the list. Admission is the school's decision.",
    ],
    looksLike: [
      "A student holding three famous names and no idea what living costs in those cities.",
      "Results that do not match the programmes on a social-media list.",
      "A family that wants one honest conversation about budget before applications start.",
      "A working professional who needs a programme that still fits a job and a family.",
    ],
    process: [
      "A first conversation: goals, results, budget, and who is travelling. Parents are welcome.",
      "We compare programmes against entry rules, cost and the career you want.",
      "You receive a shortlist you can explain at home, with stretch and fit named honestly.",
      "We agree which applications to open first, and what documents to start gathering.",
      "We hand you to Application Assistance when the list is real, or we tell you if the list is not ready.",
      "If you already have an offer, we send you to Visa, Travel, Briefing or Housing instead of forcing this page.",
    ],
    leave: "You should leave with a shortlist you can defend, a sense of cost, and a named next step. You should be able to explain it at the kitchen table without us on the call.",
    notDo: "We will not sell a ranking as a life plan. We will not promise an offer. We will tell you when a school is a poor use of the fee, even if it is a famous name.",
    faqs: [
      {
        q: "Do I need a destination country already?",
        a: "No. Bring the goal and the budget. We will tell you which countries and programmes are a realistic start.",
      },
      {
        q: "Can a parent join?",
        a: "Yes. We expect it. Costs, documents and timing are easier when the people who will pay and the person who will travel hear the same next step.",
      },
      {
        q: "Do you only work with universities in Europe?",
        a: "We work with the path that fits goals, results and budget. The Netherlands desk is one route, not the only one. We will say when another destination is wiser.",
      },
      {
        q: "What if I already have a school in mind?",
        a: "Bring it. We will test it against cost, entry rules and the career you want. If it holds, we move to applications. If it does not, we say so early.",
      },
    ],
  },
  "Application Assistance": {
    essay: [
      "A complete file is easier to review and harder to refuse for a missing page. This page is for the file itself: essays, forms, transcripts, references. We help you gather what each institution asked for, in the format it asked for, on time. You always see what is going in, and what is still outstanding.",
      "Completeness is the job. Admission is not a promise. We will not write a statement that is not yours. The voice has to be yours. Admissions officers can tell. We help you make it clear and complete.",
      "Names, dates and attachments are checked against the passport and the checklist before anything is sent. Nothing important should be a last-minute attachment the night before the deadline. We keep a copy you can reuse if a second school asks for the same document.",
      "Students and families who have a shortlist, or a school already chosen, use this page. If the shortlist is still open, start with University Selection. After an offer, open Visa Support. If you already applied and were refused, bring the refusal. We will look at whether the file was incomplete, the school was a poor fit, or another path is wiser.",
      "How many schools you apply to should be honest about stretch and fit, not so many that the files become careless. We will help you choose a number you can finish well.",
      "We work from East Africa with a route into institutions abroad. Deadlines are real. Starting this page late is how completeness fails.",
    ],
    practice: [
      "List every document each school actually asks for, not a generic internet list.",
      "Work through essays, forms, transcripts and references with you in the room.",
      "Check names, dates and attachments against the passport and the checklist.",
      "Keep the voice in the statement yours, while making it clear and complete.",
      "Submit on time, in the required format, and keep a copy you can reuse.",
      "Track what is still outstanding so nothing important is a last-minute attachment.",
      "Read a previous refusal with you, if you have one, before the next file goes out.",
    ],
    timing: [
      "Application windows are set by the schools. We work backwards from those dates. A file started two weeks before a deadline is how pages go missing.",
      "The first conversation is to see whether you have a shortlist, a single school, or a refusal to learn from. Paid file work is written down before we start drafting with you.",
      "We do not take a cut of an admission. Completeness is the product. The offer is the school's.",
    ],
    looksLike: [
      "A form with names and dates that do not match the passport.",
      "A personal statement that is still a list of slogans.",
      "A school checklist that nobody has compared to the attachments.",
      "A family sending five applications with only enough time to finish one well.",
    ],
    process: [
      "You bring passport bio page, transcripts, a first draft of any statement even if it is rough, the list of schools, and deadlines you already know.",
      "We list every document each school actually asks for.",
      "We work through essays, forms, transcripts and references with you.",
      "We check names, dates and attachments before the file leaves.",
      "We submit on time, in the required format, and keep a copy.",
      "We hand you a record of what was sent and what is still outstanding, then point you to visa work when an offer arrives.",
    ],
    leave: "You should leave with a file that is complete, a record of what was sent, and a clear list of what is still outstanding. Nothing important should be a last-minute attachment.",
    notDo: "We will not write a statement that is not yours. We will not promise admission. Completeness is the job. We will not hide a missed deadline in hopeful language.",
    faqs: [
      {
        q: "Do you write the essay for me?",
        a: "No. We help you make it clear and complete. The voice has to be yours. Admissions officers can tell.",
      },
      {
        q: "What if I already applied and was refused?",
        a: "Bring the refusal. We will look at whether the file was incomplete, the school was a poor fit, or another path is wiser.",
      },
      {
        q: "How many schools can we apply to?",
        a: "Enough to be honest about stretch and fit, not so many that the files become careless. We will help you choose a number you can finish well.",
      },
      {
        q: "Do you submit on my behalf?",
        a: "When the school allows it and you have seen the file, yes. You always see what is going in. A file you have not seen is not this page.",
      },
    ],
  },
  "Visa Support": {
    essay: [
      "Visa work starts after an offer is in hand. Visa rules are specific. Rumours are not a file. We guide you through the student or related visa pack: forms, financial evidence, appointments and the documents that commonly delay a decision.",
      "We do not promise an outcome. No honest firm can. We do promise a file that is complete, consistent and ready on time. Names, dates and bank evidence must tell the same story. You will know what is missing before you sit at the counter.",
      "Students and families who have an offer, a CAS or equivalent, use this page. We can explain the path before an offer exists. The file itself starts after the offer. University selection and applications come first.",
      "If a visa is refused, bring the refusal. We look at whether the file was incomplete or the path should change. We still will not promise the next outcome. Which visa you need depends on the offer and the country. The first conversation names the actual category. We do not guess from a forum.",
      "After a decision, Travel Arrangements, Pre-Departure Briefing and Accommodation Guidance come next. Booking a flight before the visa window is how families scramble.",
      "We work from Uganda, Burundi and Rwanda with a route into the destination's rules. Appointments and consulate calendars are not ours to invent.",
    ],
    practice: [
      "Read the offer and the visa rules that actually apply, not a social-media summary.",
      "Build the file: forms, funds, appointments, translations if needed.",
      "Check consistency across names, dates and bank evidence.",
      "Prepare you for the appointment so you know what is still missing.",
      "Stay until the decision, then hand you the next travel step.",
      "Read a previous refusal with you if you have one.",
      "Refuse to start a full visa file before there is an offer, while still explaining the path.",
    ],
    timing: [
      "The file starts after the offer. Appointment dates belong to the consulate. We work backwards from those dates and from term start. Starting after you have already bought a non-refundable flight is how this page becomes an emergency.",
      "The first conversation names the actual visa category. Paid file work is written down before we assemble funds evidence with you.",
      "We cannot promise the decision. Fees paid to the consulate are theirs. Our advisory fee is separate and visible.",
    ],
    looksLike: [
      "An offer in hand and a family unsure what the bank letter must look like.",
      "A previous refusal that was never read as a file problem.",
      "Travel history that needs to sit next to the form, not in a separate drawer.",
      "A CAS or equivalent with a reporting date that does not match the appointment the family hoped for.",
    ],
    process: [
      "You bring the offer letter and CAS or equivalent, proof of funds in the form the consulate asks for, travel history if you have it, and who is paying.",
      "We read the offer and the visa rules that actually apply.",
      "We build the file: forms, funds, appointments, translations if needed.",
      "We check consistency across names, dates and bank evidence.",
      "We stay until the decision.",
      "We hand you Travel Arrangements, briefing and housing as the next steps, or we read a refusal with you if that is the outcome.",
    ],
    leave: "You should leave with a complete, consistent file and a timeline for the appointment. You will know what is still missing before you sit at the counter.",
    notDo: "We will not promise a visa. No honest firm can. We will not hide a document that the consulate will ask for anyway. We will not start a full file from a rumour.",
    faqs: [
      {
        q: "Can you start before I have an offer?",
        a: "We can explain the path. The file itself starts after the offer. University selection and applications come first.",
      },
      {
        q: "What if a visa is refused?",
        a: "Bring the refusal. We look at whether the file was incomplete or the path should change. We still will not promise the next outcome.",
      },
      {
        q: "Which visa do I need?",
        a: "That depends on the offer and the country. The first conversation names the actual category. We do not guess from a forum.",
      },
      {
        q: "Do you sit with me at the appointment?",
        a: "Rules differ by country. We prepare the file and the story so you can sit the appointment. Where we can attend or remain on call, we will say so in writing. We will not pretend we can walk into every consulate.",
      },
    ],
  },
  "Travel Arrangements": {
    essay: [
      "Departure goes wrong when flights, visa windows and accommodation are planned as three separate problems. This page is for dates that have to fit together: visa window, term start, who travels, from which city. Booking a flight as a separate hobby is how people scramble at the airport.",
      "We help you set dates that fit the visa, the term start and who is travelling with you. You leave with a timeline and a checklist, not a last-minute panic. You see the cost before anyone pays. The ticket is yours.",
      "If the visa is delayed, the travel plan waits. That is the point of treating visa and flights as one path. Visa Support comes before this page if the decision is not in yet. Briefing and housing can be the same conversation.",
      "We plan the timing and help you book. We do not hide costs until the airport. Hidden mark-ups are not how this page works. We do not issue tickets as a secret side business. You see the fare.",
      "Students and families who have a visa window or an expected date use this page. Who is travelling, from which city, term start or reporting date, and any health or baggage constraint all belong in the first conversation.",
      "A parent travelling with a student needs a shared timeline. Term start in one city and a departure city that was never named is a common failure. We name those before anyone pays.",
    ],
    practice: [
      "Set the constraints: visa, term start, who travels, from which city.",
      "Plan dates that fit those constraints, including buffers that are honest.",
      "Help you book with a visible cost, not a panic at the counter.",
      "Give you a checklist for the week you fly.",
      "Hold the plan if the visa is delayed, rather than forcing a ticket.",
      "Hand you to briefing and housing if those pages are not done yet.",
      "Include a parent or companion in the same timeline when they are travelling.",
    ],
    timing: [
      "Travel planning starts when the visa window or expected date is known. Tickets follow that date, not a hope. Term start is a hard constraint; cheap fares are not a reason to arrive after registration.",
      "The first conversation names who flies, from where, and whether the visa is in. Paid planning is written down before we book with you.",
      "You see the cost before anyone pays. The ticket is in your name. We do not hide a mark-up in the itinerary.",
    ],
    looksLike: [
      "A visa date that does not match the flight already bought.",
      "A parent travelling with a student and no shared timeline.",
      "Term start in one city and a departure city that was never named.",
      "A cheap fare that arrives after registration week.",
    ],
    process: [
      "You bring your visa decision or expected date, who is travelling, from which city, term start or reporting date, and any health or baggage constraints.",
      "We set the constraints in one timeline.",
      "We plan dates that fit, including what happens if the visa is late.",
      "We help you book with a clear cost and a checklist.",
      "We hand you to Pre-Departure Briefing and Accommodation Guidance.",
      "If the visa is delayed, we wait with you rather than forcing the ticket.",
    ],
    leave: "You should leave with a timeline that fits the visa and the term, and a checklist for the week you fly. Arrival should be organised, not improvised.",
    notDo: "We will not treat flights as a separate hobby from the visa. We will not hide costs until the airport. We will not push a non-refundable fare before the visa window is real.",
    faqs: [
      {
        q: "Do you issue tickets?",
        a: "We plan the timing and help you book. You see the cost before anyone pays. The ticket is yours.",
      },
      {
        q: "What if my visa is delayed?",
        a: "Then the travel plan waits. That is the point of treating visa and flights as one path.",
      },
      {
        q: "Do you earn from airline tickets?",
        a: "You see the cost before anyone pays. We plan the timing. Hidden mark-ups are not how this page works.",
      },
      {
        q: "Can we fly from a city that is not Kampala, Kigali or Bujumbura?",
        a: "Yes. Name the city in the first conversation. The corridor is part of the plan, not an afterthought.",
      },
    ],
  },
  "Pre-Departure Briefing": {
    essay: [
      "The weeks before you travel are when families ask the practical questions: what to pack, how banking works, who to call, and what the first days on campus feel like. They deserve one sitting, not a dozen social posts. This page is that sitting.",
      "We brief you in plain language so arrival is organised. Culture, weather, money, phones, health and emergency contacts sit in one conversation. A parent should be able to reread a short note the night before the flight.",
      "We do not replace the university's own induction. We prepare you for the first days: airport, housing, campus, emergencies. We will not pretend every city works the same way.",
      "This is most useful for first-time travellers, but professionals who have not lived in that country still use it. The first days are the point. Housing is often the same meeting. Open Accommodation Guidance as well. Travel dates sit on Travel Arrangements. If there is no visa yet, start with Visa Support.",
      "The briefing can be in person in East Africa or online. The useful part is the same language for the student and the family, whether you sit with us or we speak at a distance.",
      "Questions about health, diet or access should not wait until campus. Tell us in the first conversation. We cannot invent a medical service, but we can make sure those needs are in the plan.",
    ],
    practice: [
      "Collect destination, institution and arrival date.",
      "Brief packing, money, phones, health and who to call.",
      "Walk through the first days: airport, housing, campus, emergencies.",
      "Leave a short note a parent can reread the night before the flight.",
      "Run housing in the same meeting when Accommodation Guidance is also open.",
      "Answer family questions in one sitting, not through scattered chats.",
      "Work online when you cannot sit with us, with the same language for student and parent.",
    ],
    timing: [
      "This page belongs in the weeks before you fly, after the visa path is clear enough to name an arrival date. Too early, and the advice is vague. Too late, and packing and money become a scramble.",
      "The first conversation can be short: destination, date, and the questions your family wants answered. The briefing itself is a sitting, not a slogan.",
      "There is no secret extra fee for 'orientation packages'. You know what the briefing covers before we start.",
    ],
    looksLike: [
      "A family asking what cash to carry and who to call if a flight is missed.",
      "A student who has never lived in that climate or used that banking system.",
      "Questions about health, diet or access that should not wait until campus.",
      "A parent who wants a note they can reread at 4 a.m. before the airport.",
    ],
    process: [
      "You bring destination city, institution, arrival date if you have one, family questions, and any health, diet or access need.",
      "We brief packing, money, phones, health and who to call.",
      "We walk through the first days: airport, housing, campus, emergencies.",
      "We leave a short written picture a parent can reuse.",
      "We open housing in the same meeting if that page is not done.",
      "We remain a named contact for the first days, without pretending we replace the university.",
    ],
    leave: "You should leave with a practical briefing and a written next-day picture. A parent should be able to reuse the language without us on the call.",
    notDo: "We will not replace the university's own induction. We will not pretend every city works the same way. We will not turn this into a paid 'orientation holiday'.",
    faqs: [
      {
        q: "Is this only for first-time travellers?",
        a: "It is most useful then, but professionals who have not lived in that country still use it. The first days are the point.",
      },
      {
        q: "Can housing be part of the same meeting?",
        a: "Yes. Open Accommodation Guidance as well. We often run them as one conversation.",
      },
      {
        q: "Can this be online?",
        a: "Yes. The useful part is the same language for the student and the family, whether you sit with us or we speak at a distance.",
      },
      {
        q: "Will you meet me at the airport?",
        a: "Airport meet-and-assist, if it exists for that city, is a named extra, not a surprise. The briefing still covers what to do if nobody is there.",
      },
    ],
  },
  "Accommodation Guidance": {
    essay: [
      "Housing is often the most expensive decision after fees. Campus, private halls and shared flats are not the same product. A deposit paid into an offer that is too good is a common way money disappears. This page helps you understand the options and what to look for in a contract before you pay a deposit.",
      "We do not pretend every city works the same way. You get a checklist for that destination, and a warning about the offers that are usually too good. We cannot guarantee a room. We can help you avoid the ones you should not pay for.",
      "Students and families who have term dates and a monthly budget use this page. Whether you travel alone or with family changes the product. A room meant for one person will not hold a family. Quiet, access and proximity to campus belong in the first conversation.",
      "You sign the lease. We help you read it. That is the useful part. We will not push a deposit into an offer we have not checked. You should know who is paid by whom. A hidden commission is not this page.",
      "If you arrive without housing, tell us early. Temporary options exist in some cities and not in others. Guessing on social media is how deposits disappear.",
      "Term dates and travel sit on Travel Arrangements. The first-days briefing sits on Pre-Departure Briefing. If you do not yet have an offer, start with University Selection. We often run housing and briefing as one conversation.",
    ],
    practice: [
      "Set term dates, budget and whether you travel alone or with family.",
      "Compare campus, halls and private options for that city.",
      "Show what to look for in a contract before a deposit leaves.",
      "Warn you about offers that are usually too good.",
      "Read fees that only appear on page two.",
      "Name needs: quiet, access, proximity to campus, family arrival.",
      "Tell you early if arriving without housing is a real risk in that city.",
    ],
    timing: [
      "Housing should be looked at once term dates and a monthly budget exist, not the week before the flight if the city is tight. Some campus applications open months ahead. Private markets move faster and hide more fees.",
      "The first conversation names dates, budget and who occupies the room. Paid guidance is written down before we review contracts with you.",
      "Deposits go to the housing provider, not into an unexplained MAT77 pocket. If anyone is paid for a referral, you will know.",
    ],
    looksLike: [
      "A monthly budget that cannot carry the hall that was advertised on social media.",
      "A contract with fees that only appear on page two.",
      "A family arriving together and looking at a room meant for one person.",
      "A 'guaranteed' room that asks for a deposit to a personal account.",
    ],
    process: [
      "You bring your offer and term dates, a monthly budget for rent, whether you travel alone or with family, and any need: quiet, access, proximity to campus.",
      "We compare campus, halls and private options for that city.",
      "We show what to look for in a contract before a deposit leaves.",
      "We warn you about offers that are usually too good.",
      "You sign. We stay so the checklist is used.",
      "We connect the plan to travel dates and the pre-departure briefing.",
    ],
    leave: "You should leave with a shortlist of housing types that fit the budget, a contract checklist, and a named next step. You should know what not to pay for.",
    notDo: "We will not pretend we can guarantee a room. We will not push a deposit into an offer we have not checked. We will not hide who is paid by whom.",
    faqs: [
      {
        q: "Do you sign the lease?",
        a: "No. You sign. We help you read it. That is the useful part.",
      },
      {
        q: "What if I arrive without housing?",
        a: "Tell us early. Temporary options exist in some cities and not in others. Guessing on social media is how deposits disappear.",
      },
      {
        q: "Do you take a commission from landlords?",
        a: "You should know who is paid by whom. We help you read the option. A hidden commission is not this page.",
      },
      {
        q: "Is campus housing always better?",
        a: "No. It is one product. Cost, term dates, family, access and how fast it fills all matter. We compare, we do not preach.",
      },
    ],
  },
}
