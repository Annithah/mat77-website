INSERT INTO website_pages (slug, title, eyebrow, headline, body, status, sort_order)
VALUES (
  'north-south',
  'Wing North South',
  'For organisations',
  'Wing North|South',
  $b$These services are for companies, public bodies and programmes that need a partner in East Africa and internationally.

Open a service to read the full explanation. Each page is written in plain paragraphs: what we do, who it is for, and how to begin. The short text on the card is only a starting point.

If you already know the service you need, open it and write to us from that page. If you are not sure, start with Consultancy or send a short message on Contact.$b$,
  'published',
  7
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  eyebrow = EXCLUDED.eyebrow,
  headline = EXCLUDED.headline,
  body = EXCLUDED.body,
  updated_at = NOW();

UPDATE website_pages
SET title = 'Services',
    eyebrow = 'What we offer',
    headline = 'Our|Services',
    body = $b$MAT77 offers two kinds of service. Choose the wing that matches what you need. You can always change your mind after you read a page, or write to us if you are not sure.

Wing North South is for organisations. It covers consultancy, digital work, finance, climate, infrastructure and the other sector services listed on that page. We sit with leadership, look at how the work actually runs, and stay through delivery.

Wing South North is for students, professionals and families who want to study or move abroad. It covers university choice, applications, visas, travel and arrival. The process is organised so you know what happens next, what it costs, and who to call.

Each service page is written in clear paragraphs. We do not hide the work behind slogans. If a page is not the right fit, the next page or the contact form is one click away.$b$,
    updated_at = NOW()
WHERE slug = 'services';

UPDATE website_pages
SET title = 'Wing South North',
    eyebrow = 'For students and professionals',
    headline = 'Wing South|North',
    body = $b$These services are for students, professionals and families. We stay with you from the first conversation through applications, visas, travel and the first weeks after you arrive.

Open a service to read how that step works, what you will need, and what we handle with you. The process below the list shows the order of work, so you can see the whole path before you start.

We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands. That mix matters: you have a local contact, and a route into universities and partners abroad.$b$,
    updated_at = NOW()
WHERE slug = 'gateway';

UPDATE website_pages
SET body = $b$MAT77 Ltd is a corporate group with two wings that work together. Visitors start on Services, then choose the wing that matches their need.

Wing North South supports organisations. We sit with leadership, look at how the work actually runs, and help you choose a path that can be staffed, funded and explained to a board. That may be consultancy, digital systems, finance, climate work, infrastructure, or another sector service. The aim is the same: a plan you can deliver, not a report that sits unread.

Wing South North supports people. We guide students, professionals and families from the first conversation through university choice, applications, visas, travel and arrival. The process is organised so you know what happens next, what it costs, and who to call.

We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands. That mix matters. You have a local contact who understands the region, and a route into European partners, universities and markets.

We stay with the work after the first workshop. Training, handover and a named contact are part of how we operate, so the programme does not collapse when a consultant leaves the room.

If you already know what you need, open Services and choose a wing. If you are not sure yet, start with a short conversation on Contact. We will tell you plainly whether we are the right partner.$b$,
    updated_at = NOW()
WHERE slug = 'about';

UPDATE website_pages
SET body = $b$We work with a small number of organisations so clients receive work they can trust.

A partner on this page is someone we collaborate with on delivery, introductions or shared programmes. If you want to work with us, write through Contact and we will tell you how a partnership usually starts.$b$,
    updated_at = NOW()
WHERE slug = 'partners';

UPDATE website_pages
SET body = $b$Tell us what you need in a few lines. Name the wing if you already know it: North South for organisations, or South North for study and career pathways.

The MAT77 team will respond. You can also call or email the office listed on this page or in the footer. A short, clear message is enough to start.$b$,
    updated_at = NOW()
WHERE slug = 'contact';

UPDATE services SET
  headline = 'Advice you can put to work',
  description = 'We help you decide what to do next, then stay with you while the work is delivered.',
  body = $t$Consultancy at MAT77 starts with how your organisation actually works, not with a generic framework from another country.

We sit with leadership and with the people who run the day-to-day process. Together we name the problem, the constraints, and what a good result would look like in six to twelve months. That conversation is the brief. We write it down so everyone can see it.

From there we produce a plan your team can staff and your board can understand: what to do first, who owns it, what it will cost, and how you will know it is working. We stay through delivery so the plan does not stop at a workshop.

This is for organisations that need a clear view of a messy situation. A new market. A stalled programme. A process that no longer fits. You need a partner who will not disappear after the slides.

You leave with decisions you can explain, and a contact who still answers the phone when the work gets difficult. If consultancy is not the right first step, we will say so and point you to the service that is.$t$,
  highlights = 'Clear diagnosis of the real problem|A practical plan your team can follow|Support through delivery|Reporting your board can use|A named contact after the workshop'
WHERE slug = 'consultancy';

UPDATE services SET
  headline = 'Technology that your team will use',
  description = 'We help you choose, set up and use digital tools that staff can actually work with.',
  body = $t$Digital change only works if people can use it every day. MAT77 helps you choose tools, connect them to the work you already do, and train the team that will run them.

We do not start with a product catalogue. We start with the process: what must happen, who does it, and where information gets stuck. Then we recommend systems that fit that process, not the other way around.

Implementation includes setup, data, handovers and simple reporting for managers. We stay long enough for staff to use the system without us in the room.

This is for organisations that have outgrown spreadsheets, or have bought software that nobody uses, and want a setup they can operate themselves.

The result is a system you can run — not a platform that sits unused after launch. If you need training more than software, we will say so.$t$,
  highlights = 'Process mapping before software|Systems that connect to each other|Training for the people who will run it|Simple reporting for managers|Handover you can operate'
WHERE slug IN ('it-and-digitalization', 'it-digitalization');

UPDATE services SET
  headline = 'Climate work that can be delivered',
  description = 'We turn climate and environment goals into a plan your organisation can deliver.',
  body = $t$Many organisations have climate targets and little clarity on what to do first. MAT77 helps you see the real risks, set a plan that fits how you operate, and report progress in language funders and boards understand.

We look at policy, operations and partners together so environmental work is not a separate document on a shelf. The plan is tied to staff, budget and the work you already do.

Support can include a risk review, a delivery programme, help with standards and reporting, and introductions to implementers where needed.

This is for companies, programmes and public bodies that must show climate or environment results and need a path they can staff.

You get a programme you can budget and track — not a statement of intent.$t$,
  highlights = 'Climate and environment risk review|A plan linked to your operations|Support with standards and reporting|Partners for implementation|Progress your board can read'
WHERE slug LIKE 'climate%';

UPDATE services SET
  headline = 'Finance that supports the next step',
  description = 'We help you structure money, banking relationships and reporting for growth or stability.',
  body = $t$Whether you are expanding, raising capital or tightening how money is managed, MAT77 helps you put the numbers and relationships in order.

We work with management on structure, banking conversations and the information investors or lenders expect to see. The aim is simple: you can explain your position clearly and move with fewer surprises.

That may include financial planning, introductions to banking partners, investment-ready packs, and stronger controls so reporting is trusted.

This is for organisations that need money to follow the plan — not the other way around.

You leave with a clearer picture of the numbers and a path that finance partners can understand.$t$,
  highlights = 'Financial structure and planning|Banking and partner introductions|Investment-ready information|Stronger controls and reporting|A position you can explain'
WHERE slug LIKE 'finance%';

UPDATE services SET
  headline = 'Cover that fits the real work',
  description = 'We help you understand your risks and arrange cover that matches how you actually operate.',
  body = $t$Insurance is only useful if it matches what you do. MAT77 reviews how your organisation operates, identifies the gaps, and helps you place cover with partners who understand the region.

We keep the language clear so leadership knows what is protected and what is not. Documents are organised so a claim is not a second project.

This is for organisations that have grown, changed markets, or never had cover reviewed against how they actually work.

You get protection that holds up when something goes wrong — not a generic package with silent exclusions.$t$,
  highlights = 'A plain-language view of your risks|Cover designed around operations|Trusted insurance partners|Documents ready if a claim happens|Leadership knows what is included'
WHERE slug LIKE 'insurance%';

UPDATE services SET
  headline = 'Resources planned for lasting value',
  description = 'We advise on water, energy and mineral programmes from planning through delivery.',
  body = $t$Water, energy and mineral work needs technical care and a realistic view of local conditions. MAT77 helps you plan the programme, coordinate partners, and keep delivery on a path that can be funded and maintained.

We look at the resource, the community context, and the commercial case together. That mix is what makes a project last after the first phase of funding.

Support includes planning, partner coordination, delivery oversight, and a balance of commercial and local reality.

This is for programmes and companies that must move from a study to something that can be built and kept running.

You get advice that is useful in the field, not only in a slide deck.$t$,
  highlights = 'Project and resource planning|Partner and stakeholder coordination|Delivery oversight|Commercial and local reality together|A path that can be maintained'
WHERE slug LIKE 'water%';

UPDATE services SET
  headline = 'Industry that can compete and grow',
  description = 'We help factories and industrial programmes run more clearly, with stronger supply chains.',
  body = $t$MAT77 works with manufacturers and industrial programmes that need better processes, clearer operations and more reliable supply.

We help you move from a plan on paper to a plant, partners and production that can scale. The focus is practical: fewer delays, better quality, and a team that knows how the line should run.

That can include process improvement, supply-chain readiness, quality systems, and a path from design to production.

This is for factories and industrial programmes that must compete, not only exist on a drawing.

You get an operating picture your managers can run.$t$,
  highlights = 'Process and plant improvement|Supply chain readiness|Quality and operating systems|A path from plan to production|Fewer delays, clearer ownership'
WHERE slug LIKE 'industrial%';

UPDATE services SET
  headline = 'Infrastructure planned for delivery',
  description = 'We help you plan infrastructure that can be financed, built and maintained.',
  body = $t$Infrastructure fails when design, money and local conditions are treated as separate problems. MAT77 helps you plan programmes that can actually be financed, built and kept running.

We coordinate technical, commercial and local stakeholders so the path stays realistic. Risks are named early, not after the first delay.

This is for public and private programmes that need a project they can explain to funders, contractors and the communities it serves.

You get a delivery path, not only a design.$t$,
  highlights = 'Realistic project planning|Delivery and quality oversight|Stakeholder coordination|Risks named early, not late|A case funders can follow'
WHERE slug LIKE 'infrastructure%';

UPDATE services SET
  headline = 'Movement you can track and trust',
  description = 'We help goods and people move across the region with fewer delays and clearer responsibility.',
  body = $t$Transport and logistics across East Africa depend on routes, operators, paperwork and follow-through. MAT77 helps you design the chain, choose partners, and see where delays actually happen.

We look at the corridor as a whole, not only one truck or one warehouse. Accountability is written down so someone owns each step.

This is for organisations that move goods or people and need fewer surprises in transit.

You get a setup you can measure and manage.$t$,
  highlights = 'Supply chain and corridor design|Operator selection|Documentation and compliance|Performance you can measure|Clearer responsibility on the route'
WHERE slug LIKE 'transport%';

UPDATE services SET
  headline = 'Property decisions with a clear case',
  description = 'We support property development, investment decisions and portfolio choices with a commercial view.',
  body = $t$MAT77 helps organisations and private clients look at property as a business decision: location, partners, cost, and whether the plan will still hold after construction starts.

We support development, investment analysis and portfolio review in language that is easy to brief to a board or family office.

This is for clients who need a view that goes beyond the brochure.

You get a case you can defend, and coordination through delivery if you proceed.$t$,
  highlights = 'Development advisory|Investment analysis|Portfolio review|Coordination through delivery|A case a board can read'
WHERE slug = 'real-estate';

UPDATE services SET
  headline = 'Engineering tied to the real brief',
  description = 'We connect technical specialists to the business case, so solutions can be built and run.',
  body = $t$Engineering work is strongest when it sits next to commercial and operating decisions. MAT77 coordinates specialists so the solution can be built, operated and maintained.

We help you brief the technical team, review designs, and keep delivery aligned with the original purpose.

This is for organisations that need engineering that answers the brief — not a design that cannot be staffed or paid for.

You get technical coordination with a named owner through delivery.$t$,
  highlights = 'Multi-disciplinary consulting|Design review|Technical coordination|Support through delivery|A brief the specialists can build'
WHERE slug = 'engineering';

UPDATE services SET
  headline = 'Skills that stay in the organisation',
  description = 'We train and coach your people so the work continues after the project team leaves.',
  body = $t$A project is not finished if only the consultants understand it. MAT77 designs training and coaching around the work people actually do.

We build capability inside your team so programmes do not collapse when outside support steps back.

This is for organisations that want people who can run the process, explain it, and improve it.

You get training matched to real jobs, and support after the workshop.$t$,
  highlights = 'Training matched to real jobs|Leadership and team coaching|Process handover|Support after the workshop|Skills that remain when we leave'
WHERE slug = 'capacity-building';

UPDATE services SET
  headline = 'Evidence your board can act on',
  description = 'We measure social, economic and environmental results in a way decision-makers can use.',
  body = $t$MAT77 assesses impact with methods that stand up to funders, boards and regulators — and writes the findings so someone can act on them.

We look at what changed, for whom, and what that means for the next decision.

This is for programmes that must show results, not only activity.

You get evidence, not a report that sits unread.$t$,
  highlights = 'Baseline and outcome studies|Social, economic and environmental analysis|Clear reports|Findings tied to next steps|Language funders can use'
WHERE slug = 'impact-assessment';

UPDATE services SET
  headline = 'Research with a path to use',
  description = 'We turn a research question into a pilot, a prototype, or a partnership you can run.',
  body = $t$Research only creates value when it can leave the lab. MAT77 helps organisations turn questions into prototypes, pilots and partnerships with universities and specialists.

We keep the work tied to an operating need, so the output has a home.

This is for teams that need a path from insight to something they can test and use.

You get applied research with a next step, not only a paper.$t$,
  highlights = 'Applied research design|Pilots and prototypes|University and lab partners|From insight to something you can deploy|A home for the result'
WHERE slug LIKE 'research%';

UPDATE gateway_items SET description = $t$We help you prepare applications, essays and documents so files are complete and easy to review.

You tell us the programmes you are aiming for. We list what each institution asks for, in what format, and by which date. Together we gather the pieces: forms, statements, transcripts, recommendations and any extra documents.

We check the file before it goes out. Missing pages and unclear statements are the usual reasons a file sits in a pile. We catch those early.

This is for students and professionals who do not want to guess what a university or partner expects. You stay the author of your story. We make sure the file is ready.$t$
WHERE kind = 'support' AND title = 'Application Assistance';

UPDATE gateway_items SET description = $t$We help you shortlist schools and programmes that match your goals, budget and academic profile.

A long list of famous names is not a plan. We start with what you want to study, where you can live, what you can pay, and what your results actually support. Then we build a short list you can explain to your family.

We talk through language requirements, intake dates and realistic chances. You decide. We do not sell a campus because it is easy to market.

This is for people who need a short list they can act on, not a brochure of every university we have ever heard of.$t$
WHERE kind = 'support' AND title = 'University Selection';

UPDATE gateway_items SET description = $t$We guide you through student and related visa steps after an offer is in hand.

An offer is not the end of the work. Each country has its own forms, proofs of funds, medical steps and appointment rules. We walk through those with you so you know what to collect and when.

We do not promise a visa. We help you put in a complete, honest file and keep track of the next administrative step.

This is for students and families who have an offer and need a clear visa path, in language they can follow.$t$
WHERE kind = 'support' AND title = 'Visa Support';

UPDATE gateway_items SET description = $t$We help plan flights and timing so departure is organised, not last-minute.

Once dates are known, we look at when you should travel, what tickets make sense, and how arrival lines up with housing and enrolment. The aim is a calm departure, not a rush at the airport.

We coordinate with the rest of your file so travel does not clash with visa windows or term start.

This is for people who want the journey planned as carefully as the application.$t$
WHERE kind = 'support' AND title = 'Travel Arrangements';

UPDATE gateway_items SET description = $t$We brief you on living abroad, what to expect, and how to prepare before you travel.

A visa and a ticket are not enough. You need to know how banking, phones, weather, classes and daily life usually work in the place you are going. We brief you in plain language, with time for questions.

Families are welcome in that conversation. We would rather answer a simple question in Kampala or Bujumbura than leave you to discover it alone in the first week.

This is for students and families who want to arrive prepared, not surprised.$t$
WHERE kind = 'support' AND title = 'Pre-Departure Briefing';

UPDATE gateway_items SET description = $t$We help you understand housing options and what to look for before you arrive.

Campus rooms, private rentals and temporary stays all have different costs, contracts and risks. We explain the usual options for your destination and what to check before you pay a deposit.

We do not pretend every city works the same way. We tell you what is typical, what to avoid, and when to wait until you have seen the place.

This is for people who need a roof that is safe and affordable, not only an address on a form.$t$
WHERE kind = 'support' AND title = 'Accommodation Guidance';

UPDATE gateway_items SET description = $t$A first meeting to understand your goals, timeline and budget.

You do not need a perfect plan to start. Bring what you know. We will tell you what is realistic and what we need next.$t$
WHERE kind = 'process' AND title = 'Free Consultation';

UPDATE gateway_items SET description = $t$We agree the universities and opportunities that are a realistic fit.

The short list is written down so you and your family can see why each option is there — and why others are not.$t$
WHERE kind = 'process' AND title = 'Program Selection';

UPDATE gateway_items SET description = $t$We help you gather and check the documents each institution needs.

You stay the owner of your file. We keep a checklist so nothing is left to the last evening.$t$
WHERE kind = 'process' AND title = 'Document Preparation';

UPDATE gateway_items SET description = $t$Applications go in on time, complete, and in the required format.

We track deadlines with you. A complete file on time is better than a rushed file that misses a page.$t$
WHERE kind = 'process' AND title = 'Application Submission';

UPDATE gateway_items SET description = $t$After an offer, we support the visa file and next administrative steps.

You know what to collect, who to call, and what happens if a date moves.$t$
WHERE kind = 'process' AND title = 'Visa Processing';

UPDATE gateway_items SET description = $t$We help you plan travel and prepare for arrival.

Flights, timing and the first days on the ground are part of the same plan, not an afterthought.$t$
WHERE kind = 'process' AND title = 'Travel & Departure';

UPDATE gateway_items SET description = $t$Study routes chosen with work and career in mind, not only admission.

We ask what you want to do after the degree, so the programme is not a dead end.$t$
WHERE kind = 'why' AND title = 'Better job prospects after study';

UPDATE gateway_items SET description = $t$We help you understand fees and living costs before you commit.

A clear cost picture is part of a good decision. We would rather you pause than arrive and run out of money.$t$
WHERE kind = 'why' AND title = 'Clearer costs of study and living';

UPDATE gateway_items SET description = $t$Support that continues beyond the application itself.

Admission is one step. We stay available as the next administrative and practical questions appear.$t$
WHERE kind = 'why' AND title = 'A path into international careers';

UPDATE gateway_items SET description = $t$Guidance on culture, community and what daily life can look like.

Study is not only lectures. We talk about how people actually live, so you can prepare.$t$
WHERE kind = 'why' AND title = 'A fuller life while you study';

UPDATE gateway_items SET description = $t$We explain where you may be able to work while studying.

Rules differ by country. We tell you what is allowed and what is not, without pretending every route is open.$t$
WHERE kind = 'why' AND title = 'Work-study options where they exist';

UPDATE gateway_items SET description = $t$A support desk through the process, not only at the start.

You have a named way to reach us when a date changes or a document is unclear.$t$
WHERE kind = 'why' AND title = 'Someone to call when you need help';
