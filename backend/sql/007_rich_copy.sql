UPDATE website_pages
SET body = $about$MAT77 Ltd is a corporate group with two wings that work together.

Wing North South supports organisations. We sit with leadership, look at how the work actually runs, and help you choose a path that can be staffed, funded and explained to a board. That may be consultancy, digital systems, finance, climate work, infrastructure, or another sector service. The aim is the same: a plan you can deliver, not a report that sits unread.

Wing South North supports people. We guide students, professionals and families from the first conversation through university choice, applications, visas, travel and arrival. The process is organised so you know what happens next, what it costs, and who to call.

We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands. That mix matters. You have a local contact who understands the region, and a route into European partners, universities and markets.

We stay with the work after the first workshop. Training, handover and a named contact are part of how we operate, so the programme does not collapse when a consultant leaves the room.

If you already know what you need, contact the office in the footer. If you are not sure yet, start with a short conversation. We will tell you plainly whether we are the right partner.$about$,
    headline = 'About|Our Work',
    eyebrow = 'Who we are'
WHERE slug = 'about';

UPDATE site_settings SET value = 'We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands, so you have a local contact and an international network.'
WHERE key = 'about_mission';

UPDATE site_settings SET value = 'Local offices, international reach|Clear advice and practical delivery|Education pathways through Wing South North|A named contact after the first meeting'
WHERE key = 'about_highlights';

UPDATE services SET
  headline = 'Advice you can put to work',
  body = $t$Consultancy at MAT77 starts with how your organisation actually works, not with a generic framework.

We sit with leadership and the people who run the day-to-day process. Together we name the problem, the constraints, and what a good result would look like in six to twelve months. That conversation is the brief.

From there we produce a plan your team can staff and your board can understand: what to do first, who owns it, what it will cost, and how you will know it is working. We stay through delivery so the plan does not stop at a workshop.

This is for organisations that need a clear view of a messy situation — a new market, a stalled programme, a process that no longer fits — and a partner who will not disappear after the slides.

You leave with decisions you can explain, and a contact who still answers the phone when the work gets difficult.$t$,
  highlights = 'Clear diagnosis of the real problem|A practical plan your team can follow|Support through delivery|Reporting your board can use|A named contact after the workshop'
WHERE slug = 'consultancy';

UPDATE services SET
  headline = 'Technology that your team will use',
  body = $t$Digital change only works if people can use it every day. MAT77 helps you choose tools, connect them to the work you already do, and train the team that will run them.

We do not start with a product catalogue. We start with the process: what must happen, who does it, and where information gets stuck. Then we recommend systems that fit that process, not the other way around.

Implementation includes setup, data, handovers and simple reporting for managers. We stay long enough for staff to use the system without us in the room.

This is for organisations that have outgrown spreadsheets, or have bought software that nobody uses, and want a setup they can operate themselves.

The result is a system you can run — not a platform that sits unused after launch.$t$,
  highlights = 'Process mapping before software|Systems that connect to each other|Training for the people who will run it|Simple reporting for managers|Handover you can operate'
WHERE slug IN ('it-and-digitalization', 'it-digitalization');

UPDATE services SET
  headline = 'Climate work that can be delivered',
  body = $t$Many organisations have climate targets and little clarity on what to do first. MAT77 helps you see the real risks, set a plan that fits how you operate, and report progress in language funders and boards understand.

We look at policy, operations and partners together so environmental work is not a separate document on a shelf. The plan is tied to staff, budget and the work you already do.

Support can include a risk review, a delivery programme, help with standards and reporting, and introductions to implementers where needed.

This is for companies, programmes and public bodies that must show climate or environment results and need a path they can staff.

You get a programme you can budget and track — not a statement of intent.$t$,
  highlights = 'Climate and environment risk review|A plan linked to your operations|Support with standards and reporting|Partners for implementation|Progress your board can read'
WHERE slug LIKE 'climate%';

UPDATE services SET
  headline = 'Finance that supports the next step',
  body = $t$Whether you are expanding, raising capital or tightening how money is managed, MAT77 helps you put the numbers and relationships in order.

We work with management on structure, banking conversations and the information investors or lenders expect to see. The aim is simple: you can explain your position clearly and move with fewer surprises.

That may include financial planning, introductions to banking partners, investment-ready packs, and stronger controls so reporting is trusted.

This is for organisations that need money to follow the plan — not the other way around.

You leave with a clearer picture of the numbers and a path that finance partners can understand.$t$,
  highlights = 'Financial structure and planning|Banking and partner introductions|Investment-ready information|Stronger controls and reporting|A position you can explain'
WHERE slug LIKE 'finance%';

UPDATE services SET
  headline = 'Cover that fits the real work',
  body = $t$Insurance is only useful if it matches what you do. MAT77 reviews how your organisation operates, identifies the gaps, and helps you place cover with partners who understand the region.

We keep the language clear so leadership knows what is protected and what is not. Documents are organised so a claim is not a second project.

This is for organisations that have grown, changed markets, or never had cover reviewed against how they actually work.

You get protection that holds up when something goes wrong — not a generic package with silent exclusions.$t$,
  highlights = 'A plain-language view of your risks|Cover designed around operations|Trusted insurance partners|Documents ready if a claim happens|Leadership knows what is included'
WHERE slug LIKE 'insurance%';

UPDATE services SET
  headline = 'Resources planned for lasting value',
  body = $t$Water, energy and mineral work needs technical care and a realistic view of local conditions. MAT77 helps you plan the programme, coordinate partners, and keep delivery on a path that can be funded and maintained.

We look at the resource, the community context, and the commercial case together. That mix is what makes a project last after the first phase of funding.

Support includes planning, partner coordination, delivery oversight, and a balance of commercial and local reality.

This is for programmes and companies that must move from a study to something that can be built and kept running.

You get advice that is useful in the field, not only in a slide deck.$t$,
  highlights = 'Project and resource planning|Partner and stakeholder coordination|Delivery oversight|Commercial and local reality together|A path that can be maintained'
WHERE slug LIKE 'water%';

UPDATE services SET
  headline = 'Industry that can compete and grow',
  body = $t$MAT77 works with manufacturers and industrial programmes that need better processes, clearer operations and more reliable supply.

We help you move from a plan on paper to a plant, partners and production that can scale. The focus is practical: fewer delays, better quality, and a team that knows how the line should run.

That can include process improvement, supply-chain readiness, quality systems, and a path from design to production.

This is for factories and industrial programmes that must compete, not only exist on a drawing.

You get an operating picture your managers can run.$t$,
  highlights = 'Process and plant improvement|Supply chain readiness|Quality and operating systems|A path from plan to production|Fewer delays, clearer ownership'
WHERE slug LIKE 'industrial%';

UPDATE services SET
  headline = 'Infrastructure planned for delivery',
  body = $t$Infrastructure fails when design, money and local conditions are treated as separate problems. MAT77 helps you plan programmes that can actually be financed, built and kept running.

We coordinate technical, commercial and local stakeholders so the path stays realistic. Risks are named early, not after the first delay.

This is for public and private programmes that need a project they can explain to funders, contractors and the communities it serves.

You get a delivery path, not only a design.$t$,
  highlights = 'Realistic project planning|Delivery and quality oversight|Stakeholder coordination|Risks named early, not late|A case funders can follow'
WHERE slug LIKE 'infrastructure%';

UPDATE services SET
  headline = 'Movement you can track and trust',
  body = $t$Transport and logistics across East Africa depend on routes, operators, paperwork and follow-through. MAT77 helps you design the chain, choose partners, and see where delays actually happen.

We look at the corridor as a whole, not only one truck or one warehouse. Accountability is written down so someone owns each step.

This is for organisations that move goods or people and need fewer surprises in transit.

You get a setup you can measure and manage.$t$,
  highlights = 'Supply chain and corridor design|Operator selection|Documentation and compliance|Performance you can measure|Clearer responsibility on the route'
WHERE slug LIKE 'transport%';

UPDATE services SET
  headline = 'Property decisions with a clear case',
  body = $t$MAT77 helps organisations and private clients look at property as a business decision: location, partners, cost, and whether the plan will still hold after construction starts.

We support development, investment analysis and portfolio review in language that is easy to brief to a board or family office.

This is for clients who need a view that goes beyond the brochure.

You get a case you can defend, and coordination through delivery if you proceed.$t$,
  highlights = 'Development advisory|Investment analysis|Portfolio review|Coordination through delivery|A case a board can read'
WHERE slug = 'real-estate';

UPDATE services SET
  headline = 'Engineering tied to the real brief',
  body = $t$Engineering work is strongest when it sits next to commercial and operating decisions. MAT77 coordinates specialists so the solution can be built, operated and maintained.

We help you brief the technical team, review designs, and keep delivery aligned with the original purpose.

This is for organisations that need engineering that answers the brief — not a design that cannot be staffed or paid for.

You get technical coordination with a named owner through delivery.$t$,
  highlights = 'Multi-disciplinary consulting|Design review|Technical coordination|Support through delivery|A brief the specialists can build'
WHERE slug = 'engineering';

UPDATE services SET
  headline = 'Skills that stay in the organisation',
  body = $t$A project is not finished if only the consultants understand it. MAT77 designs training and coaching around the work people actually do.

We build capability inside your team so programmes do not collapse when outside support steps back.

This is for organisations that want people who can run the process, explain it, and improve it.

You get training matched to real jobs, and support after the workshop.$t$,
  highlights = 'Training matched to real jobs|Leadership and team coaching|Process handover|Support after the workshop|Skills that remain when we leave'
WHERE slug = 'capacity-building';

UPDATE services SET
  headline = 'Evidence your board can act on',
  body = $t$MAT77 assesses impact with methods that stand up to funders, boards and regulators — and writes the findings so someone can act on them.

We look at what changed, for whom, and what that means for the next decision.

This is for programmes that must show results, not only activity.

You get evidence, not a report that sits unread.$t$,
  highlights = 'Baseline and outcome studies|Social, economic and environmental analysis|Clear reports|Findings tied to next steps|Language funders can use'
WHERE slug = 'impact-assessment';

UPDATE services SET
  headline = 'Research with a path to use',
  body = $t$Research only creates value when it can leave the lab. MAT77 helps organisations turn questions into prototypes, pilots and partnerships with universities and specialists.

We keep the work tied to an operating need, so the output has a home.

This is for teams that need a path from insight to something they can test and use.

You get applied research with a next step, not only a paper.$t$,
  highlights = 'Applied research design|Pilots and prototypes|University and lab partners|From insight to something you can deploy|A home for the result'
WHERE slug LIKE 'research%';
