import { northEssays, southEssays } from "./serviceEssays.js"

export type Faq = { q: string; a: string }

export type ServicePageCopy = {
  name: string
  description: string
  icon: string
  headline: string
  highlights: string[]
  intro: string[]
  essay?: string[]
  plain?: string[]
  looksLike?: string[]
  practice?: string[]
  who: string
  process: string[]
  ready: string[]
  timing?: string[]
  leave: string
  notDo: string
  nextPage?: string
  faqs: Faq[]
}

export type GatewayPageCopy = {
  title: string
  icon: string
  description: string
  highlights?: string[]
  intro: string[]
  essay?: string[]
  plain?: string[]
  looksLike?: string[]
  practice?: string[]
  who: string
  process: string[]
  ready: string[]
  timing?: string[]
  leave: string
  notDo: string
  nextPage?: string
  faqs: Faq[]
}

export type PageBody = {
  intro: string[]
  essay?: string[]
  plain?: string[]
  looksLike?: string[]
  practice?: string[]
  who: string
  process: string[]
  ready: string[]
  timing?: string[]
  leave: string
  notDo: string
  nextPage?: string
  faqs: Faq[]
}

export function formatServiceBody(page: PageBody) {
  return [
    (page.intro || []).join("\n\n"),
    page.essay?.length ? `The work in detail\n\n${page.essay.join("\n\n")}` : "",
    page.plain?.length ? `In plain terms\n\n${page.plain.join("\n\n")}` : "",
    page.looksLike?.length
      ? `What this looks like\n\n${page.looksLike.map((item) => `- ${item}`).join("\n")}`
      : "",
    page.practice?.length
      ? `What we actually do\n\n${page.practice.map((item) => `- ${item}`).join("\n")}`
      : "",
    page.who ? `Who it is for\n\n${page.who}` : "",
    page.process?.length
      ? `How the work runs\n\n${page.process.map((step, index) => `${String(index + 1).padStart(2, "0")}. ${step}`).join("\n")}`
      : "",
    page.ready?.length
      ? `What you should have ready\n\n${page.ready.map((item) => `- ${item}`).join("\n")}`
      : "",
    page.timing?.length ? `Time, cost and how we start\n\n${page.timing.join("\n\n")}` : "",
    page.leave ? `What you leave with\n\n${page.leave}` : "",
    page.notDo ? `What we will not do\n\n${page.notDo}` : "",
    page.nextPage ? `When to open another page\n\n${page.nextPage}` : "",
    page.faqs?.length
      ? `Questions we hear\n\n${page.faqs.map((item) => `Q: ${item.q}\nA: ${item.a}`).join("\n\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n")
}

export const northServices: ServicePageCopy[] = [
  {
    name: "Consultancy",
    description: "For companies, public bodies and programmes that still need a clear next step. We look at how the work actually runs, write a plan with owners and cost, and stay while it is delivered. Start here if you cannot yet name the sector.",
    icon: "briefcase",
    headline: "Advice you can put to work",
    highlights: [
      "A diagnosis tied to how the work actually runs",
      "A plan with owners, cost and risk",
      "Support through delivery",
      "Language a board can reuse",
    ],
    intro: [
      "Consultancy at MAT77 is for organisations that need a clear view of a problem, a realistic plan, and a partner who is still there after the workshop. We start with how the work actually runs: who does it, where it gets stuck, and what a board or funder will ask next.",
      "We sit with leadership in East Africa and, when the brief needs it, with partners through the Netherlands desk. The output is not a generic framework from another country. It is a path that can be staffed, funded and explained the next morning.",
      "If the problem is still being named, this is the right first page. If you already know the sector - digital systems, finance, climate, infrastructure, industry - open that service after the first conversation. We will tell you the order.",
    ],
    who: "Leadership teams, public bodies and programmes that need a decision they can explain, then help turning that decision into work people will actually do.",
    process: [
      "A short first note: the outcome you want, the constraint you can name, and any document that already exists.",
      "We map how the work actually happens and who owns each step.",
      "We write a plan with owners, cost, risk and a first piece of work.",
      "We stay through delivery, training and handover so the plan does not die in a slide deck.",
    ],
    ready: [
      "The outcome you want, even if you cannot name the service yet.",
      "A timeline, even if it is only this year.",
      "Any plan, set of accounts, or previous report you already have.",
      "The constraint you do not want in a brochure: budget, capacity, or politics.",
    ],
    leave: "A written next step, a named contact, and language a board can reuse. If we are not the right firm, you leave knowing why.",
    notDo: "We will not sell a logo on a report with nobody left on the line. We will not hide a fee inside a pretty pack. A paid scope starts only when it is written down.",
    faqs: [
      {
        q: "Do I need a full terms of reference before we talk?",
        a: "No. A short honest note is enough. We would rather start with an incomplete file than a long one that hides the real constraint.",
      },
      {
        q: "Can this sit next to a sector service?",
        a: "Yes. Many briefs start in consultancy and then open digital, finance, climate or infrastructure. We will tell you the order.",
      },
    ],
  },
  {
    name: "IT & Digitalization",
    description: "For organisations whose tools create extra work instead of less. We map the daily process first, then choose, connect and train people on systems they can actually run. You should leave with reporting a manager can read without calling a vendor.",
    icon: "cpu",
    headline: "Technology that your team will use",
    highlights: [
      "Process mapping before software",
      "Systems that connect to each other",
      "Training for the people who will run it",
      "Simple reporting for managers",
    ],
    intro: [
      "Digital change only works if people can use it every day. MAT77 helps you choose the right tools, connect them to your current work, and train the team that will run them.",
      "We do not start with a product catalogue. We start with the process: what must happen, who does it, and where information gets stuck. Spreadsheets, unused licences and systems that do not talk to each other are the usual starting point.",
      "The result is a setup you can operate - not a platform that sits unused after launch.",
    ],
    who: "Organisations that have outgrown spreadsheets, bought software nobody uses, or need tools that staff in more than one office can actually run.",
    process: [
      "Map the daily process before any product is chosen.",
      "Agree what must connect: finance, operations, reporting, field teams.",
      "Select, configure and test the tools with the people who will use them.",
      "Train, hand over, and stay for the first weeks after go-live.",
    ],
    ready: [
      "A plain description of the process that is failing.",
      "Who currently owns the data and the tools.",
      "Any licences or systems you already pay for.",
      "Who must be able to run the system after we leave.",
    ],
    leave: "A system staff can operate, a short guide they can follow, and reporting managers can read without calling the vendor.",
    notDo: "We will not start with a product you do not need. We will not leave a platform that only the consultant understands.",
    faqs: [
      {
        q: "Do you sell one software brand?",
        a: "No. We start with the process. The tool is chosen because staff can use it, not because it looks good in a brochure.",
      },
      {
        q: "What if we already bought a system?",
        a: "Then we look at why it is not used, what to keep, and what to stop paying for. That is often the first useful hour.",
      },
    ],
  },
  {
    name: "Climate & Environmental sustainability",
    description: "For boards and programmes that have a climate or environment goal and no first year of work. We turn the target into actions you can staff, budget and report. Progress should be something a funder can read, not a document on a shelf.",
    icon: "leaf",
    headline: "Climate work that can be delivered",
    highlights: [
      "Climate and environment risk review",
      "A plan linked to your operations",
      "Support with standards and reporting",
      "Partners for implementation",
    ],
    intro: [
      "Many organisations have climate targets and little clarity on what to do first. MAT77 helps you see the real risks, set a plan that fits how you operate, and report progress in language funders and boards understand.",
      "We work across policy, operations and partners so environmental work is not a separate document on a shelf. A target without a first year of work is not a programme.",
      "You get something you can staff, budget and track in East Africa, with a route to European partners when the brief needs that desk.",
    ],
    who: "Boards, public programmes and operators with climate or environment goals that still have no first year of work they can staff.",
    process: [
      "Review how you actually operate and where climate and environment risk sits.",
      "Name what can be done in the first year, by whom, and at what cost.",
      "Set reporting that a board or funder can read.",
      "Stay while the first actions are delivered, not only while the plan is written.",
    ],
    ready: [
      "Any target, policy or funder requirement you already have.",
      "A plain view of operations: sites, energy, waste, land, transport.",
      "Who inside the organisation will own the work.",
      "The budget range you can discuss, even if it is only a band.",
    ],
    leave: "A programme you can staff and a report format someone will actually use. The next action is named, not implied.",
    notDo: "We will not write a climate plan that cannot be funded or staffed. We will not promise a certification we do not control.",
    faqs: [
      {
        q: "Is this only for large emitters?",
        a: "No. It is for organisations that have a goal and no first year of work. Size matters less than whether we can be useful.",
      },
      {
        q: "Do you also do impact assessment?",
        a: "When evidence is the next need, yes. Open Impact Assessment if you already need a study. We will tell you if both pages apply.",
      },
    ],
  },
  {
    name: "Finance & Banking",
    description: "For management teams expanding, raising capital, or tightening how money is controlled. We put the numbers, the story and the banking relationships in one file someone can actually read. We do not lend; we prepare the conversation so you move with fewer surprises.",
    icon: "landmark",
    headline: "Finance that supports the next step",
    highlights: [
      "Financial structure and planning",
      "Banking and partner introductions",
      "Investment-ready information",
      "Stronger controls and reporting",
    ],
    intro: [
      "Whether you are expanding, raising capital or tightening how money is managed, MAT77 helps you put the numbers and relationships in order.",
      "We work with management on structure, banking conversations and the information investors or lenders expect to see. The aim is simple: you can explain your position clearly and move with fewer surprises.",
      "This sits next to consultancy when the problem is still being named, and next to insurance when cover has to match how money actually moves.",
    ],
    who: "Management teams expanding, raising capital, tightening controls, or preparing a file a bank or investor can read without a translator.",
    process: [
      "Put the current numbers and the story behind them in one place.",
      "Name the gap: working capital, structure, reporting, or a relationship that is not there.",
      "Prepare the file and the conversation for a bank, lender or investor.",
      "Strengthen the controls so the next report does not start from zero.",
    ],
    ready: [
      "Recent accounts or management numbers, even if they are incomplete.",
      "The next step you want money to support.",
      "Any existing bank or investor conversation.",
      "Who signs off inside the organisation.",
    ],
    leave: "A clearer position, a file someone can brief, and a named next conversation. You should be able to explain the numbers the next morning.",
    notDo: "We will not promise a loan, an investment or a rate we do not control. We will not hide fees inside a pack of slides.",
    faqs: [
      {
        q: "Do you lend money?",
        a: "No. We help you structure the file and the relationships. The bank or investor makes their own decision.",
      },
      {
        q: "Can a family office use this?",
        a: "Yes, when property, a company or a programme needs a commercial view of money. Real Estate is the sister page if the asset is land or buildings.",
      },
    ],
  },
  {
    name: "Insurance services",
    description: "For operators who need cover that matches how they actually work, not a generic pack. We name the risks in plain language, place cover with partners who understand the region, and keep claim documents findable. Leadership should be able to explain what is protected and what is not.",
    icon: "shield",
    headline: "Cover that fits the real work",
    highlights: [
      "A plain-language view of your risks",
      "Cover designed around operations",
      "Trusted insurance partners",
      "Documents ready if a claim happens",
    ],
    intro: [
      "Insurance is only useful if it matches what you do. MAT77 reviews how your organisation operates, identifies the gaps, and helps you place cover with partners who understand the region.",
      "We keep the language clear so leadership knows what is protected and what is not. A generic package with silent exclusions is not a programme.",
      "You get protection that holds up when something goes wrong, and documents that are ready if a claim has to be made.",
    ],
    who: "Operators, manufacturers, project sponsors and offices that need cover matching the real work, not a brochure written for another market.",
    process: [
      "Name the risks in plain language: people, assets, cargo, sites, liability.",
      "Compare what you already have with how you actually operate.",
      "Place cover with partners who understand East Africa.",
      "Keep claim documents in a form someone can find at 6 a.m.",
    ],
    ready: [
      "How you operate: sites, vehicles, staff, cargo, contracts.",
      "Current policies, if you have them.",
      "Any recent incident or near-miss.",
      "Who must approve spend.",
    ],
    leave: "A clear view of what is covered, what is not, and who to call. Leadership should be able to explain the gap without an underwriter in the room.",
    notDo: "We will not pretend every risk can be insured. We will not hide exclusions in small print. A claim outcome is not something we can guarantee.",
    faqs: [
      {
        q: "Are you an insurer?",
        a: "We help you understand risk and place cover with partners. The policy is with the insurer. We stay so the file is usable when it matters.",
      },
      {
        q: "Does this cover students travelling?",
        a: "Travel and arrival for study sit in Wing South North. This page is for organisations. If both apply, write both in the message.",
      },
    ],
  },
  {
    name: "Water, Energy and Mineral Resources",
    description: "For public programmes and operators planning water, energy or mineral work that has to last. We hold the resource, the people who live with it, and the money in one brief. You should be able to explain the next actions to a funder and to someone at the site.",
    icon: "droplet",
    headline: "Resources planned for lasting value",
    highlights: [
      "Project and resource planning",
      "Partner and stakeholder coordination",
      "Delivery oversight",
      "A balance of commercial and local reality",
    ],
    intro: [
      "Water, energy and mineral work needs technical care and a realistic view of local conditions. MAT77 helps you plan the programme, coordinate partners, and keep delivery on a path that can be funded and maintained.",
      "We look at the resource, the community context and the commercial case together. A slide deck that cannot survive the field is not advice.",
      "Engineering, infrastructure and climate often sit next to this page. We will tell you which door to open first.",
    ],
    who: "Public programmes, operators and sponsors who must plan a resource so it can be financed, delivered and kept running in East Africa.",
    process: [
      "Set the brief: the resource, the users, the money, and who must agree.",
      "Plan partners and the sequence of work that can actually be staffed.",
      "Keep delivery oversight tied to the original purpose.",
      "Hand over in language operators and communities can reuse.",
    ],
    ready: [
      "The resource and the location, even if the map is still rough.",
      "Any licence, study or community conversation already started.",
      "Who is paying and who must live with the result.",
      "The constraint: water, power, access, or politics.",
    ],
    leave: "A programme path that can be funded and a set of next actions that hold in the field, not only in a capital city office.",
    notDo: "We will not treat the commercial case and the local reality as two separate files. We will not promise a licence or a resource result we do not control.",
    faqs: [
      {
        q: "Is this only mining?",
        a: "No. Water, energy and minerals sit on the same page because the planning problem is the same: a resource, a community, and money that has to last.",
      },
      {
        q: "Do you replace the engineer?",
        a: "No. We connect the technical work to the brief. Open Engineering when specialists must be coordinated against a commercial purpose.",
      },
    ],
  },
  {
    name: "Industrialization & Manufacturing",
    description: "For factories and industrial programmes that need the line, the supply chain and quality to hold. We look at how the plant actually runs, name delays, and set a path from plan to production. The operators stay yours; the improvement has to survive after we leave.",
    icon: "factory",
    headline: "Industry that can compete and grow",
    highlights: [
      "Process and plant improvement",
      "Supply chain readiness",
      "Quality and operating systems",
      "A path from plan to production",
    ],
    intro: [
      "MAT77 works with manufacturers and industrial programmes that need better processes, clearer operations and more reliable supply.",
      "We help you move from a plan on paper to a plant, partners and production that can scale. The focus is practical: fewer delays, better quality, and a team that knows how the line should run.",
      "Capacity building is the sister page when the gap is skills. Transport is the sister page when the gap is the corridor. We will tell you if both apply.",
    ],
    who: "Factory owners, industrial programmes and sponsors who need the line, the supply chain and the quality system to hold after the consultant leaves.",
    process: [
      "See how the line and the supply chain actually run today.",
      "Name the delays, quality gaps and ownership gaps.",
      "Set a path from plan to production that people can staff.",
      "Train and hand over so the improvement does not live in a workshop.",
    ],
    ready: [
      "What you make, or what you intend to make.",
      "Where the plant or programme sits.",
      "The main delays you already know.",
      "Who owns quality and who owns supply.",
    ],
    leave: "A clearer operating picture, a first set of changes with owners, and a team that can explain how the line should run.",
    notDo: "We will not sell equipment you do not need. We will not write a factory plan that cannot be staffed or supplied.",
    faqs: [
      {
        q: "Do you run the factory for us?",
        a: "No. We help you run it more clearly. The operators stay yours. Training is part of the same job.",
      },
      {
        q: "Can this include logistics?",
        a: "Yes when inbound or outbound movement is the delay. Open Transport and Logistics for the corridor itself.",
      },
    ],
  },
  {
    name: "Infrastructure Development",
    description: "For sponsors who need an asset that can be financed, built and kept running. Design, money and local conditions stay one brief. Risks are named before the first contractor arrives, not after.",
    icon: "hard-hat",
    headline: "Infrastructure planned for delivery",
    highlights: [
      "Realistic project planning",
      "Delivery and quality oversight",
      "Stakeholder coordination",
      "Risks named early, not late",
    ],
    intro: [
      "Infrastructure fails when design, money and local conditions are treated as separate problems. MAT77 helps you plan programmes that can actually be financed, built and kept running.",
      "We coordinate technical, commercial and local stakeholders so the path stays realistic. You get a project you can explain to funders, contractors and the communities it serves.",
      "Engineering and real estate often sit next to this page. We will tell you which one to open first.",
    ],
    who: "Sponsors, public bodies and private developers who need infrastructure that can be financed, built and maintained - not only designed.",
    process: [
      "Plan against money, land, access and who must agree.",
      "Name risks before the first contractor arrives.",
      "Coordinate design, finance and local stakeholders as one brief.",
      "Stay through delivery oversight and handover.",
    ],
    ready: [
      "The asset you want built or restored.",
      "Where it sits, and who uses it.",
      "Any design, cost or land document you already have.",
      "Who is paying and who will maintain it.",
    ],
    leave: "A path that can be explained to a funder and a contractor, with risks named early. Maintenance is part of the same conversation.",
    notDo: "We will not treat design, money and local conditions as three separate files. We will not promise a build result we do not control.",
    faqs: [
      {
        q: "Do you construct?",
        a: "We plan, coordinate and oversee. Construction is with contractors. The point of this page is that those pieces stay one brief.",
      },
      {
        q: "Is a building a real estate job or infrastructure?",
        a: "If the question is investment, location and portfolio, open Real Estate. If the question is a public or networked asset that must be financed and maintained, stay here.",
      },
    ],
  },
  {
    name: "Transport and Logistics",
    description: "For teams moving goods or people across East Africa who are tired of delays with no named owner. We look at the whole corridor - origin, border, warehouse, last mile - and make it clear who is responsible when a load sits.",
    icon: "truck",
    headline: "Movement you can track and trust",
    highlights: [
      "Supply chain and corridor design",
      "Operator selection",
      "Documentation and compliance",
      "Performance you can measure",
    ],
    intro: [
      "Transport and logistics across East Africa depend on routes, operators, paperwork and follow-through. MAT77 helps you design the chain, choose partners, and see where delays actually happen.",
      "We look at the corridor as a whole, not only one truck or one warehouse. You get a setup with clearer accountability and fewer surprises in transit.",
      "Manufacturing, insurance and trade-related finance often sit next to this page.",
    ],
    who: "Teams moving goods or people across East African corridors who are tired of delays with no named owner.",
    process: [
      "Map the corridor as a whole: origin, border, warehouse, last mile.",
      "See where time and money are lost, and who currently owns that step.",
      "Choose operators and paperwork that match the real route.",
      "Set measures so the next delay has a name, not a rumour.",
    ],
    ready: [
      "What moves, from where to where.",
      "How often, and how urgent.",
      "Who you already use, and where they fail.",
      "The documents that usually stall the load.",
    ],
    leave: "A chain you can explain, operators with a job description, and a way to see the next delay before it becomes a story.",
    notDo: "We will not pretend one warehouse solves a corridor. We will not hide who is responsible when a load sits.",
    faqs: [
      {
        q: "Do you own trucks?",
        a: "No. We design the chain and help you choose operators. Accountability is the product.",
      },
      {
        q: "Can this help a factory?",
        a: "Yes, when inbound materials or outbound goods are the delay. Open Industrialization if the line itself is the problem.",
      },
    ],
  },
  {
    name: "Real Estate",
    description: "For companies, family offices and private clients who need a property decision they can explain. We look at location, title, cost and use as one case: buy, develop, hold, lease or sell. A pretty rendering is not a plan a board can reuse the next morning.",
    icon: "home",
    headline: "Property decisions with a clear case",
    highlights: [
      "Development advisory from the first site question",
      "Investment analysis a board can brief",
      "Portfolio review for land and buildings you already hold",
      "Coordination through design, partners and delivery",
    ],
    intro: [
      "MAT77 looks at property as a business decision, not a brochure. Location, partners, cost, title, use and whether the plan will still hold after construction starts all sit in one conversation.",
      "We support organisations and private clients who are buying, developing, holding or disposing of land and buildings in East Africa, with a route to European partners when the brief needs that desk. A pretty rendering is not a case. A case is something a board, a family office or a lender can reuse the next morning.",
      "This page covers three kinds of work. Development advisory is for a site or a scheme that still has to be planned. Investment analysis is for a purchase or a partnership that still has to be justified. Portfolio review is for assets you already hold and need to explain: keep, improve, lease, or sell.",
      "Infrastructure is the sister page when the asset is a public or networked work that must be financed and maintained. Finance and banking is the sister page when the block is capital structure rather than the building. Engineering sits next to both when specialists must be briefed against the commercial purpose.",
    ],
    who: "Companies, public bodies, family offices and private clients who need a property decision they can explain: a site, a development, a purchase, or a portfolio that no longer has a clear story.",
    process: [
      "Name the decision: buy, develop, hold, lease, partner, or sell - and who must agree.",
      "Test location, use, title, cost, partners and the market the asset must live in.",
      "Write a case a board or family can brief, including what would make you walk away.",
      "Coordinate design, commercial partners and delivery so the original purpose does not drift.",
      "Stay through the first stages of delivery or handover so the file does not die at the workshop.",
    ],
    ready: [
      "The asset or the location, even if you only have a plot number and a question.",
      "What you want the property to do: occupy, let, operate, hold, or sell.",
      "Any title, survey, design, offer or accounts you already have.",
      "The money constraint: equity, debt, partner, or a budget band.",
      "Who else has to live with the decision: board, family, lender, or community.",
    ],
    leave: "A written view of the case: what the property is, what it will cost, what has to be true for the plan to hold, and what happens next if you say yes. You should be able to brief it without us in the room.",
    notDo: "We will not sell a brochure as analysis. We will not promise a price, a permit, a tenant or a construction result we do not control. A paid scope starts only when it is written down: what we will do, what you will do, and what we cannot promise.",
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
        q: "What if the block is money, not the building?",
        a: "Open Finance & Banking for structure and lender conversations. Stay on this page for the asset itself. If both apply, write both. We will set the order.",
      },
    ],
  },
  {
    name: "Engineering",
    description: "For sponsors whose technical work has drifted from the commercial brief. We connect specialists to the purpose so the solution can be built, operated and maintained. A design that cannot be staffed or paid for is a failed brief.",
    icon: "cog",
    headline: "Engineering tied to the real brief",
    highlights: [
      "Multi-disciplinary consulting",
      "Design review",
      "Technical coordination",
      "Support through delivery",
    ],
    intro: [
      "Engineering work is strongest when it sits next to commercial and operating decisions. MAT77 coordinates specialists so the solution can be built, operated and maintained.",
      "We help you brief the technical team, review designs, and keep delivery aligned with the original purpose. You get engineering that answers the brief - not a design that cannot be staffed or paid for.",
    ],
    who: "Sponsors and operators whose technical work has drifted from the commercial brief, or who need specialists coordinated without losing the original purpose.",
    process: [
      "Write the brief in language specialists and a board can both use.",
      "Bring the right disciplines to the table.",
      "Review design against cost, operations and maintenance.",
      "Stay through delivery so the purpose does not drift.",
    ],
    ready: [
      "What the asset or system must do.",
      "Any design or specification you already have.",
      "Who will operate it after handover.",
      "The constraint: cost, skills, or time.",
    ],
    leave: "A technical path tied to the brief, with owners for design, build and run. The next morning, a non-engineer should still understand the purpose.",
    notDo: "We will not treat engineering as a separate island. A design that cannot be staffed or paid for is a failed brief.",
    faqs: [
      {
        q: "Are you a design firm?",
        a: "We coordinate and review so the design answers the brief. Specialists still do specialist work. The point is that the brief stays one document.",
      },
      {
        q: "Infrastructure or engineering?",
        a: "Infrastructure is the programme that must be financed and maintained. Engineering is the technical work inside that programme. We will tell you which page leads.",
      },
    ],
  },
  {
    name: "Capacity Building",
    description: "For teams that must still run the work after the project team leaves. We train and coach against the jobs people actually do, then hand over the process so it stays in the organisation. If we do not come back next month, it should still run.",
    icon: "users",
    headline: "Skills that stay in the organisation",
    highlights: [
      "Training matched to real jobs",
      "Leadership and team coaching",
      "Process handover",
      "Support after the workshop",
    ],
    intro: [
      "A project is not finished if only the consultants understand it. MAT77 designs training and coaching around the work people actually do.",
      "We build capability inside your team so programmes do not collapse when outside support steps back. You get people who can run the process, explain it, and improve it.",
    ],
    who: "Teams that will still need to run the work after the project team leaves - operators, managers, and the people who must explain it to a board.",
    process: [
      "Match training to real jobs, not a generic curriculum.",
      "Coach leaders and operators in the same language.",
      "Hand over the process in a form the team can reuse.",
      "Stay after the workshop for the first weeks of use.",
    ],
    ready: [
      "The work people must be able to do after we leave.",
      "Who will attend, and who will own the process.",
      "Any current manual or system they already ignore.",
      "When the outside team is supposed to step back.",
    ],
    leave: "People who can run, explain and improve the work. The test is simple: if we do not come back next month, does it still run?",
    notDo: "We will not count a workshop as delivery. Training that ends when the room empties is not this service.",
    faqs: [
      {
        q: "Is this only classroom training?",
        a: "No. It is training, coaching and handover against real jobs. The classroom is only one tool.",
      },
      {
        q: "Can this sit after consultancy?",
        a: "Yes. Many briefs start with a plan and fail at handover. Capacity building is how the plan stays in the organisation.",
      },
    ],
  },
  {
    name: "Impact Assessment",
    description: "For funders, boards and programmes that need evidence they can act on. We measure what changed, for whom, and what that means for the next decision. A study that only the author understands is not finished work.",
    icon: "bar-chart",
    headline: "Evidence your board can act on",
    highlights: [
      "Baseline and outcome studies",
      "Social, economic and environmental analysis",
      "Clear reports",
      "Findings tied to next steps",
    ],
    intro: [
      "MAT77 assesses impact with methods that stand up to funders, boards and regulators - and writes the findings so someone can act on them.",
      "We look at what changed, for whom, and what that means for the next decision. You get evidence, not a report that sits unread.",
    ],
    who: "Funders, boards and programmes that need evidence they can act on, not a study that only the author understands.",
    process: [
      "Set the question and the baseline.",
      "Measure what changed, for whom, and at what cost.",
      "Write findings in language a board can reuse.",
      "Tie every main finding to a next decision.",
    ],
    ready: [
      "The programme or investment you want judged.",
      "What a funder or board has already asked for.",
      "Any baseline, monitoring data or previous study.",
      "The decision the evidence is supposed to support.",
    ],
    leave: "A report someone can act on: what changed, for whom, and what to do next. If a finding has no owner, we have not finished.",
    notDo: "We will not write evidence that cannot be used. We will not promise a rating or a funder decision we do not control.",
    faqs: [
      {
        q: "Is this the same as climate work?",
        a: "Climate is the programme. Impact assessment is the evidence. Open both if you need a plan and a study. We will set the order.",
      },
      {
        q: "How long does a study take?",
        a: "It depends on the question and the data you already have. The first conversation is to name a realistic window, not to guess a slogan.",
      },
    ],
  },
  {
    name: "Research & Development (R&D)",
    description: "For organisations with a research question that must leave the folder. We turn it into a pilot, a prototype or a partnership with a named owner in your team. Universities and labs are partners when they add value, not the only client.",
    icon: "flask",
    headline: "Research with a path to use",
    highlights: [
      "Applied research design",
      "Pilots and prototypes",
      "University and lab partners",
      "From insight to something you can deploy",
    ],
    intro: [
      "Research only creates value when it can leave the lab. MAT77 helps organisations turn questions into prototypes, pilots and partnerships with universities and specialists.",
      "We keep the work tied to an operating need, so the output has a home. You get a path from insight to something your team can test and use.",
    ],
    who: "Organisations with a research question that must become a pilot, a prototype, or a partnership - not a paper that never leaves the folder.",
    process: [
      "Frame the operating need in one paragraph.",
      "Design the research, pilot or prototype against that need.",
      "Find university, lab or specialist partners when they add value.",
      "Hand the output to a team that can test and run it.",
    ],
    ready: [
      "The question you want answered.",
      "Where the answer must live: a product, a process, a policy.",
      "Any work already done in a lab, a university, or a pilot.",
      "Who will own the result after the study.",
    ],
    leave: "A path from insight to something you can deploy, with a named owner. If only the researcher understands the output, we have failed.",
    notDo: "We will not treat research as decoration. A question with no home in the operation is not this service.",
    faqs: [
      {
        q: "Do you run a laboratory?",
        a: "We design the path and the partnerships. Labs and universities do laboratory work. The point is that the output has an owner in your organisation.",
      },
      {
        q: "Is this only for universities?",
        a: "No. Companies and programmes use it when a question must become a pilot. Universities are partners, not the only client.",
      },
    ],
  },
]

export const southSupport: GatewayPageCopy[] = [
  {
    title: "University Selection",
    icon: "graduation-cap",
    description: "We help you shortlist schools and programmes that match your goals, budget and academic profile - not only the names that sound familiar. You leave with a list you can defend at home: stretch, fit, cost, and whether the course matches the career you want. This is usually the first step if you do not yet have an offer.",
    highlights: [
      "A shortlist you can explain at home",
      "Stretch, fit and cost named honestly",
      "A named next step for applications",
    ],
    intro: [
      "A shortlist should match your goals, budget and academic profile - not only the names that sound familiar. We help you compare programmes, entry requirements and living costs before you spend months on applications.",
      "We will tell you when a school is a stretch, a fit, or a poor use of the fee. The aim is a list you can defend to your family and to yourself.",
      "This is usually the first South North page if you do not yet have an offer. Application assistance comes next. Visa, travel, briefing and housing follow the offer.",
    ],
    who: "Students choosing a first degree or a master's, professionals who need a programme that still fits work and family, and parents who want the cost in one place.",
    process: [
      "A first conversation: goals, results, budget, and who is travelling.",
      "We compare programmes against entry rules, cost and the career you want.",
      "You receive a shortlist you can explain at home, with stretch and fit named honestly.",
      "We agree which applications to open first, and what documents to start gathering.",
    ],
    ready: [
      "Your latest results or predicted grades.",
      "A budget range for fees and living, even if it is only a band.",
      "The subjects or career you are aiming at.",
      "Whether a parent or sponsor will sit in the conversation.",
    ],
    leave: "A shortlist you can defend, a sense of cost, and a named next step. You should be able to explain it at the kitchen table.",
    notDo: "We will not sell a ranking as a life plan. We will not promise an offer. We will tell you when a school is a poor use of the fee.",
    faqs: [
      {
        q: "Do I need a destination country already?",
        a: "No. Bring the goal and the budget. We will tell you which countries and programmes are a realistic start.",
      },
      {
        q: "Can a parent join?",
        a: "Yes. We expect it. Costs, documents and timing are easier when the people who will pay and the person who will travel hear the same next step.",
      },
    ],
  },
  {
    title: "Application Assistance",
    icon: "file-text",
    description: "We help you prepare applications, essays and documents so each school receives what it asked for, in the format it asked for. You always see what is going in, and what is still outstanding. Completeness is the job; admission is not a promise.",
    highlights: [
      "A complete file, not a last-minute pack",
      "Names, dates and attachments checked",
      "A record of what was sent",
    ],
    intro: [
      "A complete file is easier to review and harder to refuse for a missing page. We help you gather essays, forms and supporting documents so each institution receives what it asked for, in the format it asked for.",
      "We check names, dates and attachments against the checklist before anything is sent. You always see what is going in, and what is still outstanding.",
    ],
    who: "Students and families who have a shortlist, or a school already chosen, and need the file to be complete rather than last-minute.",
    process: [
      "List every document each school actually asks for.",
      "Work through essays, forms, transcripts and references with you in the room.",
      "Check names, dates and attachments before the file leaves.",
      "Submit on time, in the required format, and keep a copy you can reuse.",
    ],
    ready: [
      "Passport bio page and academic transcripts.",
      "A first draft of any personal statement, even if it is rough.",
      "The list of schools you are considering.",
      "Deadlines you already know.",
    ],
    leave: "A file that is complete, a record of what was sent, and a clear list of what is still outstanding. Nothing important should be a last-minute attachment.",
    notDo: "We will not write a statement that is not yours. We will not promise admission. Completeness is the job.",
    faqs: [
      {
        q: "Do you write the essay for me?",
        a: "No. We help you make it clear and complete. The voice has to be yours. Admissions officers can tell.",
      },
      {
        q: "What if I already applied and was refused?",
        a: "Bring the refusal. We will look at whether the file was incomplete, the school was a poor fit, or another path is wiser.",
      },
    ],
  },
  {
    title: "Visa Support",
    icon: "plane",
    description: "Visa work starts after an offer is in hand. We guide you through the student or related visa file: forms, financial evidence, appointments and the documents that commonly delay a decision. We do not promise an outcome; we do promise a file that is complete and consistent.",
    highlights: [
      "A complete, consistent visa file",
      "A timeline for the appointment",
      "You know what is missing before the counter",
    ],
    intro: [
      "Visa work starts after an offer is in hand. We guide you through the student or related visa file: forms, financial evidence, appointments and the documents that commonly delay a decision.",
      "We do not promise an outcome. We do promise a file that is complete, consistent and ready on time.",
    ],
    who: "Students and families who have an offer, a CAS or equivalent, and need the visa file to be complete rather than guessed from rumours.",
    process: [
      "Read the offer and the visa rules that actually apply.",
      "Build the file: forms, funds, appointments, translations if needed.",
      "Check consistency across names, dates and bank evidence.",
      "Stay until the decision, then hand you the next travel step.",
    ],
    ready: [
      "The offer letter and CAS or equivalent.",
      "Proof of funds in the form the consulate asks for.",
      "Travel history if you have it.",
      "Who is paying, and how that will be shown.",
    ],
    leave: "A complete, consistent file and a timeline for the appointment. You will know what is still missing before you sit at the counter.",
    notDo: "We will not promise a visa. No honest firm can. We will not hide a document that the consulate will ask for anyway.",
    faqs: [
      {
        q: "Can you start before I have an offer?",
        a: "We can explain the path. The file itself starts after the offer. University selection and applications come first.",
      },
      {
        q: "What if a visa is refused?",
        a: "Bring the refusal. We look at whether the file was incomplete or the path should change. We still will not promise the next outcome.",
      },
    ],
  },
  {
    title: "Travel Arrangements",
    icon: "map-pin",
    description: "We help plan flights and timing so departure fits the visa window, the term start and who is travelling with you. You leave with a timeline and a checklist, not a last-minute scramble at the airport. If the visa is delayed, the travel plan waits.",
    highlights: [
      "Dates that fit visa and term",
      "A checklist for the week you fly",
      "Cost visible before anyone pays",
    ],
    intro: [
      "Departure goes wrong when flights, visa windows and accommodation are planned as three separate problems. We help you set dates that fit the visa, the term start and who is travelling with you.",
      "You leave with a timeline, not a last-minute scramble at the airport.",
    ],
    who: "Students and families who have a visa window or an expected date and need flights and timing to match term start, not a guess.",
    process: [
      "Set the constraints: visa, term start, who travels, from which city.",
      "Plan dates that fit those constraints.",
      "Help you book with a clear checklist, not a panic.",
      "Hand you to briefing and housing if those pages are not done yet.",
    ],
    ready: [
      "Your visa decision or expected date.",
      "Who is travelling and from which city.",
      "Term start or reporting date.",
      "Any health or baggage constraints.",
    ],
    leave: "A timeline that fits the visa and the term, and a checklist for the week you fly. Arrival should be organised, not improvised.",
    notDo: "We will not treat flights as a separate hobby from the visa. We will not hide costs until the airport.",
    faqs: [
      {
        q: "Do you issue tickets?",
        a: "We plan the timing and help you book. You see the cost before anyone pays. The ticket is yours.",
      },
      {
        q: "What if my visa is delayed?",
        a: "Then the travel plan waits. That is the point of treating visa and flights as one path.",
      },
    ],
  },
  {
    title: "Pre-Departure Briefing",
    icon: "calendar",
    description: "We brief you on living abroad so the weeks before you fly are organised: packing, money, phones, health, who to call, and what the first days on campus feel like. Families hear the same language in one sitting, not from a dozen social posts.",
    highlights: [
      "Packing, money, phones and who to call",
      "First days walked through",
      "A note a parent can reread",
    ],
    intro: [
      "The weeks before you travel are when families ask the practical questions: what to pack, how banking works, who to call, and what the first days on campus feel like.",
      "We brief you in plain language so arrival is organised. Culture, weather, money and emergency contacts sit in one conversation.",
    ],
    who: "Students and families in the weeks before travel who want the practical questions answered in one sitting, not from a dozen social posts.",
    process: [
      "Collect destination, institution and arrival date.",
      "Brief packing, money, phones, health and who to call.",
      "Walk through the first days: airport, housing, campus, emergencies.",
      "Leave a short note a parent can reread the night before the flight.",
    ],
    ready: [
      "Your destination city and institution.",
      "Arrival date if you have one.",
      "Questions your family wants answered.",
      "Any health, diet or access need we should know.",
    ],
    leave: "A practical briefing and a written next-day picture. A parent should be able to reuse the language without us on the call.",
    notDo: "We will not replace the university's own induction. We will not pretend every city works the same way.",
    faqs: [
      {
        q: "Is this only for first-time travellers?",
        a: "It is most useful then, but professionals who have not lived in that country still use it. The first days are the point.",
      },
      {
        q: "Can housing be part of the same meeting?",
        a: "Yes. Open Accommodation Guidance as well. We often run them as one conversation.",
      },
    ],
  },
  {
    title: "Accommodation Guidance",
    icon: "building",
    description: "We help you understand housing options and what to look for in a contract before you pay a deposit. Campus, private halls and shared flats are compared against your budget and whether you travel alone or with family. We cannot guarantee a room; we can help you avoid offers that are usually too good.",
    highlights: [
      "Options compared to your budget",
      "A contract checklist before deposit",
      "Warnings about offers that are too good",
    ],
    intro: [
      "Housing is often the most expensive decision after fees. We help you understand the options - campus, private halls, shared flats - and what to look for in a contract before you pay a deposit.",
      "We do not pretend every city works the same way. You get a checklist for that destination, and a warning about the offers that are usually too good.",
    ],
    who: "Students and families who have term dates and a monthly budget, and need housing options they can compare without guessing.",
    process: [
      "Set term dates, budget and whether you travel alone or with family.",
      "Compare campus, halls and private options for that city.",
      "Show what to look for in a contract before a deposit leaves.",
      "Warn you about offers that are usually too good.",
    ],
    ready: [
      "Your offer and term dates.",
      "A monthly budget for rent.",
      "Whether you are travelling alone or with family.",
      "Any need: quiet, access, proximity to campus.",
    ],
    leave: "A shortlist of housing types that fit the budget, a contract checklist, and a named next step. You should know what not to pay for.",
    notDo: "We will not pretend we can guarantee a room. We will not push a deposit into an offer we have not checked.",
    faqs: [
      {
        q: "Do you sign the lease?",
        a: "No. You sign. We help you read it. That is the useful part.",
      },
      {
        q: "What if I arrive without housing?",
        a: "Tell us early. Temporary options exist in some cities and not in others. Guessing on social media is how deposits disappear.",
      },
    ],
  },
]

type Depth = {
  intro?: string[]
  essay?: string[]
  plain?: string[]
  looksLike?: string[]
  practice?: string[]
  who?: string
  process?: string[]
  ready?: string[]
  timing?: string[]
  leave?: string
  notDo?: string
  nextPage?: string
  faqs?: Faq[]
}

function deepen<
  T extends {
    intro: string[]
    who: string
    process: string[]
    ready: string[]
    leave: string
    notDo: string
    faqs: Faq[]
    plain?: string[]
    looksLike?: string[]
    nextPage?: string
  },
>(item: T, extra?: Depth): T {
  if (!extra) return item
  return {
    ...item,
    intro: [...item.intro, ...(extra.intro || [])],
    essay: extra.essay,
    plain: [...(item.plain || []), ...(extra.plain || [])],
    looksLike: [...(item.looksLike || []), ...(extra.looksLike || [])],
    practice: extra.practice,
    timing: extra.timing,
    nextPage: extra.nextPage ?? item.nextPage,
    faqs: [...item.faqs, ...(extra.faqs || [])],
    who: extra.who ? `${item.who}\n\n${extra.who}` : item.who,
    process: extra.process?.length ? extra.process : item.process,
    ready: extra.ready?.length ? [...item.ready, ...extra.ready] : item.ready,
    leave: extra.leave ? `${item.leave}\n\n${extra.leave}` : item.leave,
    notDo: extra.notDo ? `${item.notDo}\n\n${extra.notDo}` : item.notDo,
  }
}

const northDepth: Record<string, Depth> = {
  Consultancy: {
    intro: [
      "Think of this page as the place you start when you know something is wrong, but you cannot yet name the service. A process is slow. Staff ignore a new rule. A board wants a decision by a date. We sit in that confusion with you and turn it into a first piece of work that someone can own.",
    ],
    plain: [
      "In everyday language: we help you see the problem clearly, write a plan your people can actually run, and stay in the room while the first steps happen. You should be able to explain the plan to a colleague who was not in the meeting.",
      "You do not need a perfect file to begin. You need an honest sentence about what you want, by when, and what you cannot spend.",
    ],
    looksLike: [
      "A leadership team that has three versions of the same problem and needs one written path.",
      "A programme that looks strong on paper and stalls when staff have to run it.",
      "A board that asked for a decision, not another workshop.",
    ],
    who: "If you already know it is a digital, finance, climate or infrastructure problem, you can still start here. We will tell you which specialist page to open second.",
    nextPage: "If the problem is already named, open that sector page. Digital tools: IT & Digitalization. Money and banks: Finance & Banking. Climate targets: Climate & Environmental sustainability. A factory or a road: Industrialization or Infrastructure. This page is for naming the work.",
    faqs: [
      {
        q: "How long is the first conversation?",
        a: "Long enough to name the wing, the likely service, and the next written step. It is not a paid project yet. If paid work begins, that is written down first.",
      },
      {
        q: "Will you work at our office?",
        a: "When the work needs it, yes. We also work from Kampala, Bujumbura, Kigali and the Netherlands desk. The point is a named person, not a travel policy.",
      },
    ],
  },
  "IT & Digitalization": {
    intro: [
      "This page is for the moment a tool is supposed to help and instead creates extra work. People keep a parallel spreadsheet. Two offices cannot see the same number. A licence is paid and unused. We start with the daily job, then choose or fix the tool.",
    ],
    plain: [
      "In everyday language: we make sure your software matches how your people actually work. We do not begin with a brand name. We begin with: what must happen, who does it, and where the information gets stuck.",
      "When we finish, a manager should be able to get a simple report without calling a vendor, and a staff member should know which screen to use without asking a consultant.",
    ],
    looksLike: [
      "A finance team still reconciling in Excel after a new system went live.",
      "A field office that cannot enter data because the process was designed in a capital city.",
      "Three tools that do not talk to each other, so nobody trusts the number.",
    ],
    nextPage: "If the block is money and banking relationships, open Finance & Banking. If people will not run the new process after go-live, open Capacity Building. If you still cannot name the problem, start with Consultancy.",
    faqs: [
      {
        q: "Will you train our staff?",
        a: "Yes. Training is part of this page. A system nobody can run is not a finished job.",
      },
      {
        q: "Can we keep a tool we already paid for?",
        a: "Often yes. The first useful hour is to see why it is unused, what to keep, and what to stop paying for.",
      },
    ],
  },
  "Climate & Environmental sustainability": {
    intro: [
      "This page is for organisations that have said they will act on climate or environment and then stall on the first year of work. A target without owners, a budget and a report someone will read is not a programme yet.",
    ],
    plain: [
      "In everyday language: we turn a climate or environment goal into a plan you can staff this year. We look at how you already operate - sites, energy, waste, land, transport - and write the next actions in language a board or funder can reuse.",
      "You should leave knowing what happens in month one, who owns it, and how you will show progress. Not a document that sits on a shelf.",
    ],
    looksLike: [
      "A board that adopted a target and asked what to do before the next AGM.",
      "A programme that must report to a funder and has no baseline.",
      "An operator who knows the risk but has no first-year budget line.",
    ],
    nextPage: "If you need a study of what already changed, open Impact Assessment. If the work is water, power or minerals as a resource programme, open Water, Energy and Mineral Resources. If you still need the problem named, start with Consultancy.",
    faqs: [
      {
        q: "Do we need a specialist climate team in-house first?",
        a: "No. You need someone who will own the first actions. We help you name that person and the work they will do.",
      },
    ],
  },
  "Finance & Banking": {
    intro: [
      "This page is for the moment money is the constraint: you want to grow, raise capital, tighten how cash is controlled, or walk into a bank with a file someone can actually read.",
    ],
    plain: [
      "In everyday language: we help you put the numbers, the story and the relationships in order. A lender or a board should be able to follow your position without a translator sitting next to you.",
      "We do not lend. We prepare the file and the conversation so you can move with fewer surprises.",
    ],
    looksLike: [
      "Management numbers that exist in three versions and no one version that a bank would accept.",
      "A growth plan that cannot be explained as cash, timing and risk.",
      "A relationship with a bank that has gone quiet because the file was incomplete.",
    ],
    nextPage: "If the asset is land or buildings, open Real Estate. If the risk is cover rather than capital, open Insurance services. If the organisation still cannot name the problem, start with Consultancy.",
    faqs: [
      {
        q: "Do you replace our accountant?",
        a: "No. We work with the numbers you already have and the people who own them. The aim is a clearer position, not a new department.",
      },
    ],
  },
  "Insurance services": {
    intro: [
      "This page is for organisations that have a policy, or think they need one, and are not sure it matches the real work: sites, vehicles, cargo, staff, contracts. A generic pack with silent exclusions is not protection.",
    ],
    plain: [
      "In everyday language: we look at how you actually operate, say what is covered and what is not, and help you place cover with partners who understand East Africa. Leadership should be able to explain the gap without an underwriter in the room.",
      "When something goes wrong, documents should be findable. That is part of the same job.",
    ],
    looksLike: [
      "A factory that bought a package and later found the site or the cargo was excluded.",
      "A project sponsor who cannot tell a board what happens if a vehicle or a contractor fails.",
      "A claim that stalled because the file was not ready at 6 a.m.",
    ],
    nextPage: "This page is for organisations. Travel cover for students sits in Wing South North. If money structure is the block, open Finance & Banking. If the risk is a property decision, open Real Estate.",
    faqs: [
      {
        q: "Will you handle a claim for us?",
        a: "We help you keep the file ready and work with the insurer. The policy is with the insurer. You will know who does what.",
      },
    ],
  },
  "Water, Energy and Mineral Resources": {
    intro: [
      "This page is for programmes where a resource - water, power, minerals - has to be planned so it can be financed, delivered and kept running. A slide that cannot survive the field is not a plan.",
    ],
    plain: [
      "In everyday language: we help you plan the resource, the people who must live with it, and the money that has to last. Technical care and local reality sit in the same conversation.",
      "You should be able to explain the next actions to a funder and to someone who works at the site.",
    ],
    looksLike: [
      "A water or energy programme with partners but no sequence of work that can be staffed.",
      "A mineral or resource brief that treats community and commercial case as two separate files.",
      "A design that looks complete until someone asks who maintains it.",
    ],
    nextPage: "If the work is a networked public asset that must be built and maintained, also read Infrastructure Development. If specialists must be coordinated against a commercial brief, open Engineering. Climate targets sit on the climate page.",
    faqs: [
      {
        q: "Do you replace the government or the operator?",
        a: "No. We plan, coordinate and stay useful in the field. The licence and the resource result are not things we can promise.",
      },
    ],
  },
  "Industrialization & Manufacturing": {
    intro: [
      "This page is for factories and industrial programmes that need the line, the supply and the quality system to hold. A plan on paper that cannot become production is not finished work.",
    ],
    plain: [
      "In everyday language: we look at how the plant actually runs, where delays and quality gaps sit, and how to get from a plan to production people can staff. The operators stay yours. The improvement has to survive after we leave.",
      "You should be able to walk the line with a visitor and explain how it is supposed to run.",
    ],
    looksLike: [
      "A plant with frequent stoppages and no named owner for the cause.",
      "A new product that cannot be supplied because inbound materials arrive late.",
      "Quality rules that exist in a manual and not on the floor.",
    ],
    nextPage: "If the delay is the corridor rather than the line, open Transport and Logistics. If the gap is skills after the consultant leaves, open Capacity Building. Engineering sits next to this page when specialists must match the brief.",
    faqs: [
      {
        q: "Do you sell machines?",
        a: "No. We will not sell equipment you do not need. If a machine is required, that is a written decision with an owner, not a catalogue.",
      },
    ],
  },
  "Infrastructure Development": {
    intro: [
      "This page is for sponsors who need an asset that can be financed, built and kept running. Design, money and local conditions have to stay one brief. When they split, projects stall.",
    ],
    plain: [
      "In everyday language: we help you plan infrastructure so a funder, a contractor and the people who will use it can all follow the same story. Risks are named before the first contractor arrives, not after.",
      "Maintenance is part of the conversation from the start. An asset nobody can keep running is not a success.",
    ],
    looksLike: [
      "A scheme with a design and no realistic money path.",
      "Stakeholders who have never heard the same version of the purpose.",
      "A build that started before land, access or maintenance was settled.",
    ],
    nextPage: "If the question is investment, location and portfolio of buildings, open Real Estate. If the question is the technical design against a commercial purpose, open Engineering. Resource programmes sit on Water, Energy and Mineral Resources.",
    faqs: [
      {
        q: "Are you the contractor?",
        a: "No. We plan, coordinate and oversee. Construction is with contractors. The point of this page is that those pieces stay one brief.",
      },
    ],
  },
  "Transport and Logistics": {
    intro: [
      "This page is for teams moving goods or people across East Africa who are tired of delays with no named owner. One warehouse does not fix a corridor.",
    ],
    plain: [
      "In everyday language: we look at the whole chain - origin, border, warehouse, last mile - and make it clear who is responsible when a load sits. You should be able to see the next delay before it becomes a rumour.",
      "Paperwork, operators and routes sit in the same plan. Treating them as hobbies is how time disappears.",
    ],
    looksLike: [
      "Cargo that waits at a border while nobody owns the document that is missing.",
      "A factory that cannot plan production because inbound materials have no reliable time.",
      "A passenger or staff movement that is booked as three separate problems: visa, flight, last mile.",
    ],
    nextPage: "If the delay is inside the factory, open Industrialization & Manufacturing. If the risk is cargo cover, open Insurance services. Student travel sits in Wing South North under Travel Arrangements.",
    faqs: [
      {
        q: "Can you track every truck?",
        a: "We design accountability and measures. Tracking tools are chosen only if staff will use them. The corridor is the product, not a gadget.",
      },
    ],
  },
  "Real Estate": {
    intro: [
      "This page is for a property decision that has to survive a board, a family or a lender the next morning. A brochure is not a case. A case says what the asset is, what it costs, what has to be true, and what would make you walk away.",
    ],
    plain: [
      "In everyday language: we help you decide whether to buy, develop, hold, lease, partner or sell - and we stay while that decision is written down in language other people can reuse.",
      "We look at location, title, use, cost, partners and whether the plan still holds after construction starts. You should be able to brief it without us in the room.",
    ],
    looksLike: [
      "Land you already hold and no clear story: keep, improve, let, or sell.",
      "A purchase that looks attractive until someone asks about title, access or who will occupy it.",
      "A family or board that cannot agree because each person has a different version of the cost.",
    ],
    who: "Parents and family offices are welcome in the first meeting. Property is often a family decision. The same language should work for the person who pays and the person who will occupy.",
    nextPage: "If the block is capital structure rather than the building, open Finance & Banking. If the asset is a public or networked work that must be financed and maintained, open Infrastructure Development. If specialists must match the commercial purpose, open Engineering.",
    faqs: [
      {
        q: "Can you value the property for a bank?",
        a: "We write a commercial case. Formal valuation, if a lender requires it, sits with a valuer. You will know who is who.",
      },
      {
        q: "Do you manage tenants?",
        a: "This page is advisory. Day-to-day management, if needed, sits with operators. We help you decide; we do not hide who does the next job.",
      },
    ],
  },
  Engineering: {
    intro: [
      "This page is for the moment technical work has drifted from the original purpose, or specialists need a brief that a board can still understand. A design that cannot be staffed or paid for is a failed brief.",
    ],
    plain: [
      "In everyday language: we connect engineers and other specialists to the commercial and operating decision. The purpose stays one document. A non-engineer should still understand what the asset is for.",
      "We brief, review and stay through delivery so the design does not quietly become something else.",
    ],
    looksLike: [
      "A design that grew after the budget was set.",
      "Specialists who were never given the same purpose.",
      "A handover that only the consultant can operate.",
    ],
    nextPage: "Infrastructure is the programme that must be financed and maintained. Engineering is the technical work inside that programme. Real Estate is the property decision. We will tell you which page leads.",
    faqs: [
      {
        q: "Will you stamp drawings?",
        a: "Licensed specialists stamp specialist work. We keep the brief and the coordination. The point is that the purpose does not get lost between them.",
      },
    ],
  },
  "Capacity Building": {
    intro: [
      "This page is for the moment a project only lives in the consultant's head. If the team cannot run, explain and improve the work next month, the project is not finished.",
    ],
    plain: [
      "In everyday language: we train and coach against the jobs people actually do, then hand over the process so it stays in the organisation. A workshop that ends when the room empties is not this service.",
      "The test is simple. If we do not come back, does it still run?",
    ],
    looksLike: [
      "A new process that collapsed when the project team left.",
      "Managers who cannot explain the work to their own staff.",
      "A manual nobody opens because it was not written for real jobs.",
    ],
    nextPage: "Capacity building often follows Consultancy, IT & Digitalization or a sector programme. If you still need the problem named, start with Consultancy. If the tool is the issue, open IT & Digitalization.",
    faqs: [
      {
        q: "Is this a certificate course?",
        a: "It is training, coaching and handover against your work. A certificate, if useful, is not the product. People who can run the process are the product.",
      },
    ],
  },
  "Impact Assessment": {
    intro: [
      "This page is for funders, boards and programmes that need evidence they can act on. A study that only the author understands is not evidence yet.",
    ],
    plain: [
      "In everyday language: we measure what changed, for whom, and what that means for the next decision. Every main finding should have an owner. If a report cannot be used the next morning, we have not finished.",
      "We write so a board or a funder can reuse the language without us in the room.",
    ],
    looksLike: [
      "A funder who asked for results and received a document nobody can brief.",
      "A programme that has activity reports but no baseline.",
      "A board that must decide whether to continue, change or stop.",
    ],
    nextPage: "Climate is the programme. Impact assessment is the evidence. Open both if you need a plan and a study. Research & Development is for a question that must become a pilot, not only a report.",
    faqs: [
      {
        q: "Can you guarantee a positive result?",
        a: "No. Honest evidence can say that something did not work. That is still useful if it tells you what to do next.",
      },
    ],
  },
  "Research & Development (R&D)": {
    intro: [
      "This page is for a question that must leave the folder. A paper with no home in the operation is decoration. We keep research tied to something your team can test and run.",
    ],
    plain: [
      "In everyday language: we turn a research question into a pilot, a prototype or a partnership with a named owner in your organisation. Universities and labs are partners when they add value. They are not the only client.",
      "If only the researcher understands the output, we have failed.",
    ],
    looksLike: [
      "A company with a question and no path to a trial.",
      "A lab result with no operator who will take it.",
      "A partnership conversation that never became a pilot.",
    ],
    nextPage: "If you need evidence of what already changed, open Impact Assessment. If you need a digital tool staff will use, open IT & Digitalization. If the problem is still being named, start with Consultancy.",
    faqs: [
      {
        q: "Who owns the intellectual property?",
        a: "That is written in the scope before paid work starts. We will not hide it in a handshake.",
      },
    ],
  },
}

const southDepth: Record<string, Depth> = {
  "University Selection": {
    intro: [
      "This is usually the first South North page if you do not yet have an offer. A ranking is not a life plan. A shortlist is a list you can explain at home: stretch, fit, cost, and whether the programme matches the career you want.",
    ],
    plain: [
      "In everyday language: we help you choose schools you can actually attend, not only names that sound impressive. We compare entry rules, fees, living costs and the course itself. You should be able to repeat the shortlist to a parent without us on the call.",
      "We will say when a school is a poor use of the fee. That sentence is part of the work.",
    ],
    looksLike: [
      "A student with three famous names and no idea what they cost.",
      "Results that do not match the programmes on a social-media list.",
      "A family that wants one honest conversation about budget before applications start.",
    ],
    nextPage: "When a school is chosen, open Application Assistance. After an offer, open Visa Support, then Travel, Pre-Departure Briefing and Accommodation Guidance. You can enter later if you already have an offer.",
    faqs: [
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
    intro: [
      "This page is for the file itself: essays, forms, transcripts, references. A missing page is a common reason a file is hard to review. Completeness is the job. Admission is not a promise.",
    ],
    plain: [
      "In everyday language: we help you send what the school actually asked for, in the format it asked for, on time. You always see what is going in. The voice in the statement has to be yours. Admissions officers can tell.",
      "Nothing important should be a last-minute attachment the night before the deadline.",
    ],
    looksLike: [
      "A form with names and dates that do not match the passport.",
      "A personal statement that is still a list of slogans.",
      "A school checklist that nobody has compared to the attachments.",
    ],
    nextPage: "If the shortlist is still open, start with University Selection. After an offer, open Visa Support. We will tell you if you skipped a step that still matters.",
    faqs: [
      {
        q: "How many schools can we apply to?",
        a: "Enough to be honest about stretch and fit, not so many that the files become careless. We will help you choose a number you can finish well.",
      },
    ],
  },
  "Visa Support": {
    intro: [
      "This page starts after an offer is in hand. Visa rules are specific. Rumours are not a file. We build the student or related visa pack so it is complete, consistent and ready for the appointment.",
    ],
    plain: [
      "In everyday language: we help you gather the forms, the proof of funds and the documents the consulate actually asks for. We check that names, dates and bank evidence tell the same story.",
      "We cannot promise the decision. We can promise you will know what is missing before you sit at the counter.",
    ],
    looksLike: [
      "An offer in hand and a family unsure what the bank letter must look like.",
      "A previous refusal that was never read as a file problem.",
      "Travel history that needs to sit next to the form, not in a separate drawer.",
    ],
    nextPage: "University Selection and Application Assistance come first if there is no offer yet. After a visa decision, open Travel Arrangements, then Pre-Departure Briefing and Accommodation Guidance.",
    faqs: [
      {
        q: "Which visa do I need?",
        a: "That depends on the offer and the country. The first conversation names the actual category. We do not guess from a forum.",
      },
    ],
  },
  "Travel Arrangements": {
    intro: [
      "This page is for dates that have to fit together: visa window, term start, who travels, from which city. Booking a flight as a separate hobby is how people scramble at the airport.",
    ],
    plain: [
      "In everyday language: we help you set a timeline and a checklist for the week you fly. You see the cost before anyone pays. The ticket is yours.",
      "If the visa is delayed, the travel plan waits. That is the point of treating them as one path.",
    ],
    looksLike: [
      "A visa date that does not match the flight already bought.",
      "A parent travelling with a student and no shared timeline.",
      "Term start in one city and a departure city that was never named.",
    ],
    nextPage: "Visa Support comes before this page if the decision is not in yet. Briefing and housing can be the same conversation. Open those pages if they are not done.",
    faqs: [
      {
        q: "Do you earn from airline tickets?",
        a: "You see the cost before anyone pays. We plan the timing. Hidden mark-ups are not how this page works.",
      },
    ],
  },
  "Pre-Departure Briefing": {
    intro: [
      "This page is for the practical week before you fly: packing, money, phones, health, who to call, and what the first days feel like. Families ask these questions. They deserve one sitting, not a dozen social posts.",
    ],
    plain: [
      "In everyday language: we brief you so arrival is organised. A parent should be able to reread a short note the night before the flight. We do not replace the university's own induction. We prepare you for the first days.",
    ],
    looksLike: [
      "A family asking what cash to carry and who to call if a flight is missed.",
      "A student who has never lived in that climate or used that banking system.",
      "Questions about health, diet or access that should not wait until campus.",
    ],
    nextPage: "Housing is often the same meeting. Open Accommodation Guidance. Travel dates sit on Travel Arrangements. If there is no visa yet, start with Visa Support.",
    faqs: [
      {
        q: "Can this be online?",
        a: "Yes. The useful part is the same language for the student and the family, whether you sit with us or we speak at a distance.",
      },
    ],
  },
  "Accommodation Guidance": {
    intro: [
      "This page is for the second-biggest cost after fees. Campus, private halls and shared flats are not the same product. A deposit paid into an offer that is too good is a common way money disappears.",
    ],
    plain: [
      "In everyday language: we help you compare housing types for that city, against your budget and whether you travel alone or with family. We show what to look for in a contract before money leaves.",
      "We cannot guarantee a room. We can help you avoid the offers that are usually too good.",
    ],
    looksLike: [
      "A monthly budget that cannot carry the hall that was advertised on social media.",
      "A contract with fees that only appear on page two.",
      "A family arriving together and looking at a room meant for one person.",
    ],
    nextPage: "Term dates and travel sit on Travel Arrangements. The first-days briefing sits on Pre-Departure Briefing. If you do not yet have an offer, start with University Selection.",
    faqs: [
      {
        q: "Do you take a commission from landlords?",
        a: "You should know who is paid by whom. We help you read the option. A hidden commission is not this page.",
      },
    ],
  },
}

export function northSeedRows(): Array<[string, string, string, string, string, string]> {
  return northServices.map((item) => {
    const page = deepen(deepen(item, northDepth[item.name]), northEssays[item.name])
    return [page.name, page.description, page.icon, page.headline, formatServiceBody(page), page.highlights.join("|")]
  })
}

export function southSupportSeedRows(): Array<[string, string, string, string, string | null]> {
  return southSupport.map((item) => {
    const page = deepen(deepen(item, southDepth[item.title]), southEssays[item.title])
    return [
      "support",
      page.title,
      formatServiceBody({
        intro: [page.description, ...page.intro],
        essay: page.essay,
        plain: page.plain,
        looksLike: page.looksLike,
        practice: page.practice,
        who: page.who,
        process: page.process,
        ready: page.ready,
        timing: page.timing,
        leave: page.leave,
        notDo: page.notDo,
        nextPage: page.nextPage,
        faqs: page.faqs,
      }),
      page.icon,
      null,
    ]
  })
}
