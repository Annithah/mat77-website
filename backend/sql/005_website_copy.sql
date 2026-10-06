UPDATE website_pages SET
  eyebrow = 'MAT77 Corporate Group',
  headline = 'Global|Solutions',
  body = 'We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.'
WHERE slug = 'home';

UPDATE website_pages SET
  eyebrow = 'Who we are',
  headline = 'About|Our Work',
  body = 'MAT77 Ltd is a corporate group with two wings. Wing North South supports organisations with consultancy and sector services. Wing South North helps students, experts and families with study and career pathways abroad.'
WHERE slug = 'about';

UPDATE website_pages SET
  title = 'Wing North South',
  eyebrow = 'Wing North South',
  headline = 'Our|Services',
  body = 'Click a service to open its page. Each page explains what we do, who it is for, and how to begin. If you already know what you need, you can go straight to Contact.'
WHERE slug = 'services';

UPDATE website_pages SET
  title = 'Wing South North',
  eyebrow = 'Wing South North',
  headline = 'Pathways|Abroad',
  body = 'We guide students, professionals and families from the first conversation through applications, visas, travel and arrival - so the process is organised and easier to follow.'
WHERE slug = 'gateway';

UPDATE website_pages SET
  eyebrow = 'Who we work with',
  headline = 'Our Partners',
  body = 'Selected organisations we collaborate with so clients receive work they can trust.'
WHERE slug = 'partners';

UPDATE website_pages SET
  eyebrow = 'Start a conversation',
  headline = 'Let''s Talk',
  body = 'Tell us what you need in a few lines. The MAT77 team will respond, and you can also call or email the office listed in the footer.'
WHERE slug = 'contact';

INSERT INTO site_settings (key, value) VALUES
  ('tagline', 'We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.'),
  ('motto', 'MAT77 Corporate Group'),
  ('about_mission', 'We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands, so you have a local contact and an international network.'),
  ('about_highlights', 'Local offices, international reach|Clear advice and practical delivery|Education pathways through Wing South North')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW();

UPDATE services SET
  description = 'We help you decide what to do next - then stay with you while the work is delivered.',
  headline = 'Advice you can put to work',
  body = 'MAT77 consultancy is for organisations that need a clear view of a problem, a realistic plan, and help turning that plan into results.

We sit with leadership, look at how the work actually runs, and recommend a path that fits your people, budget and market - in East Africa and internationally.

You leave with decisions you can explain, and a partner who does not disappear after the workshop.',
  highlights = 'Clear diagnosis of the problem|A practical plan your team can follow|Support through delivery|Reporting your board can use'
WHERE slug = 'consultancy';

UPDATE services SET
  description = 'We help you choose, set up and use digital tools that staff can actually work with.',
  headline = 'Technology that your team will use',
  body = 'Digital change only works if people can use it every day. MAT77 helps you choose the right tools, connect them to your current work, and train the team that will run them.

We do not start with a product catalogue. We start with the process: what must happen, who does it, and where information gets stuck.

The result is a system you can operate - not a platform that sits unused after launch.',
  highlights = 'Process mapping before software|Systems that connect to each other|Training for the people who will run it|Simple reporting for managers'
WHERE slug = 'it-and-digitalization';

UPDATE services SET
  description = 'We turn climate and environment goals into a plan your organisation can deliver.',
  headline = 'Climate work that can be delivered',
  body = 'Many organisations have climate targets, but little clarity on what to do first. MAT77 helps you see the real risks, set a plan that fits how you operate, and report progress in language funders and boards understand.

We work across policy, operations and partners so environmental work is not a separate document on a shelf.

You get a programme you can staff, budget and track.',
  highlights = 'Climate and environment risk review|A plan linked to your operations|Support with standards and reporting|Partners for implementation'
WHERE slug = 'climate-and-environmental-sustainability';

UPDATE services SET
  description = 'We help you structure money, banking relationships and reporting for growth or stability.',
  headline = 'Finance that supports the next step',
  body = 'Whether you are expanding, raising capital or tightening how money is managed, MAT77 helps you put the numbers and relationships in order.

We work with management on structure, banking conversations and the information investors or lenders expect to see.

The aim is simple: you can explain your position clearly and move with fewer surprises.',
  highlights = 'Financial structure and planning|Banking and partner introductions|Investment-ready information|Stronger controls and reporting'
WHERE slug = 'finance-and-banking';

UPDATE services SET
  description = 'We help you understand your risks and arrange cover that matches how you actually operate.',
  headline = 'Cover that fits the real work',
  body = 'Insurance is only useful if it matches what you do. MAT77 reviews how your organisation operates, identifies the gaps, and helps you place cover with partners who understand the region.

We keep the language clear so leadership knows what is protected and what is not.

You get protection that holds up when something goes wrong - not a generic package with silent exclusions.',
  highlights = 'A plain-language view of your risks|Cover designed around operations|Trusted insurance partners|Documents ready if a claim happens'
WHERE slug = 'insurance-services';

UPDATE services SET
  description = 'We advise on water, energy and mineral programmes from planning through delivery.',
  headline = 'Resources planned for lasting value',
  body = 'Water, energy and mineral work needs technical care and a realistic view of local conditions. MAT77 helps you plan the programme, coordinate partners, and keep delivery on a path that can be funded and maintained.

We look at the resource, the community context, and the commercial case together.

You get advice that is useful in the field, not only in a slide deck.',
  highlights = 'Project and resource planning|Partner and stakeholder coordination|Delivery oversight|A balance of commercial and local reality'
WHERE slug = 'water-energy-and-mineral-resources';

UPDATE services SET
  description = 'We help factories and industrial programmes run more clearly, with stronger supply chains.',
  headline = 'Industry that can compete and grow',
  body = 'MAT77 works with manufacturers and industrial programmes that need better processes, clearer operations and more reliable supply.

We help you move from a plan on paper to a plant, partners and production that can scale.

The focus is practical: fewer delays, better quality, and a team that knows how the line should run.',
  highlights = 'Process and plant improvement|Supply chain readiness|Quality and operating systems|A path from plan to production'
WHERE slug = 'industrialization-and-manufacturing';

UPDATE services SET
  description = 'We help you plan infrastructure that can be financed, built and maintained.',
  headline = 'Infrastructure planned for delivery',
  body = 'Infrastructure fails when design, money and local conditions are treated as separate problems. MAT77 helps you plan programmes that can actually be financed, built and kept running.

We coordinate technical, commercial and local stakeholders so the path stays realistic.

You get a project you can explain to funders, contractors and the communities it serves.',
  highlights = 'Realistic project planning|Delivery and quality oversight|Stakeholder coordination|Risks named early, not late'
WHERE slug = 'infrastructure-development';

UPDATE services SET
  description = 'We help goods and people move across the region with fewer delays and clearer responsibility.',
  headline = 'Movement you can track and trust',
  body = 'Transport and logistics across East Africa depend on routes, operators, paperwork and follow-through. MAT77 helps you design the chain, choose partners, and see where delays actually happen.

We look at the corridor as a whole, not only one truck or one warehouse.

You get a setup with clearer accountability and fewer surprises in transit.',
  highlights = 'Supply chain and corridor design|Operator selection|Documentation and compliance|Performance you can measure'
WHERE slug = 'transport-and-logistics';

UPDATE services SET
  description = 'We support property development, investment decisions and portfolio choices with a commercial view.',
  headline = 'Property decisions with a clear case',
  body = 'MAT77 helps organisations and private clients look at property as a business decision: location, partners, cost, and whether the plan will still hold after construction starts.

We support development, investment analysis and portfolio review in language that is easy to brief to a board or family office.

You get a view that goes beyond the brochure.',
  highlights = 'Development advisory|Investment analysis|Portfolio review|Coordination through delivery'
WHERE slug = 'real-estate';

UPDATE services SET
  description = 'We connect technical specialists to the business case, so solutions can be built and run.',
  headline = 'Engineering tied to the real brief',
  body = 'Engineering work is strongest when it sits next to commercial and operating decisions. MAT77 coordinates specialists so the solution can be built, operated and maintained.

We help you brief the technical team, review designs, and keep delivery aligned with the original purpose.

You get engineering that answers the brief - not a design that cannot be staffed or paid for.',
  highlights = 'Multi-disciplinary consulting|Design review|Technical coordination|Support through delivery'
WHERE slug = 'engineering';

UPDATE services SET
  description = 'We train and coach your people so the work continues after the project team leaves.',
  headline = 'Skills that stay in the organisation',
  body = 'A project is not finished if only the consultants understand it. MAT77 designs training and coaching around the work people actually do.

We build capability inside your team so programmes do not collapse when outside support steps back.

You get people who can run the process, explain it, and improve it.',
  highlights = 'Training matched to real jobs|Leadership and team coaching|Process handover|Support after the workshop'
WHERE slug = 'capacity-building';

UPDATE services SET
  description = 'We measure social, economic and environmental results in a way decision-makers can use.',
  headline = 'Evidence your board can act on',
  body = 'MAT77 assesses impact with methods that stand up to funders, boards and regulators - and writes the findings so someone can act on them.

We look at what changed, for whom, and what that means for the next decision.

You get evidence, not a report that sits unread.',
  highlights = 'Baseline and outcome studies|Social, economic and environmental analysis|Clear reports|Findings tied to next steps'
WHERE slug = 'impact-assessment';

UPDATE services SET
  description = 'We turn a research question into a pilot, a prototype, or a partnership you can run.',
  headline = 'Research with a path to use',
  body = 'Research only creates value when it can leave the lab. MAT77 helps organisations turn questions into prototypes, pilots and partnerships with universities and specialists.

We keep the work tied to an operating need, so the output has a home.

You get a path from insight to something your team can test and use.',
  highlights = 'Applied research design|Pilots and prototypes|University and lab partners|From insight to something you can deploy'
WHERE slug = 'research-and-development-randd';

UPDATE gateway_items SET title = 'Application Assistance', description = 'We help you prepare applications, essays and documents so files are complete and easy to review.' WHERE kind = 'support' AND sort_order = 1;
UPDATE gateway_items SET title = 'University Selection', description = 'We help you shortlist schools and programmes that match your goals, budget and academic profile.' WHERE kind = 'support' AND sort_order = 2;
UPDATE gateway_items SET title = 'Visa Support', description = 'We guide you through student and related visa steps after an offer is in hand.' WHERE kind = 'support' AND sort_order = 3;
UPDATE gateway_items SET title = 'Travel Arrangements', description = 'We help plan flights and timing so departure is organised, not last-minute.' WHERE kind = 'support' AND sort_order = 4;
UPDATE gateway_items SET title = 'Pre-Departure Briefing', description = 'We brief you on living abroad, what to expect, and how to prepare before you travel.' WHERE kind = 'support' AND sort_order = 5;
UPDATE gateway_items SET title = 'Accommodation Guidance', description = 'We help you understand housing options and what to look for before you arrive.' WHERE kind = 'support' AND sort_order = 6;

UPDATE gateway_items SET title = 'Free Consultation', description = 'A first meeting to understand your goals, timeline and budget.' WHERE kind = 'process' AND sort_order = 7;
UPDATE gateway_items SET title = 'Program Selection', description = 'We agree the universities and opportunities that are a realistic fit.' WHERE kind = 'process' AND sort_order = 8;
UPDATE gateway_items SET title = 'Document Preparation', description = 'We help you gather and check the documents each institution needs.' WHERE kind = 'process' AND sort_order = 9;
UPDATE gateway_items SET title = 'Application Submission', description = 'Applications go in on time, complete, and in the required format.' WHERE kind = 'process' AND sort_order = 10;
UPDATE gateway_items SET title = 'Visa Processing', description = 'After an offer, we support the visa file and next administrative steps.' WHERE kind = 'process' AND sort_order = 11;
UPDATE gateway_items SET title = 'Travel & Departure', description = 'We help you plan travel and prepare for arrival.' WHERE kind = 'process' AND sort_order = 12;

UPDATE gateway_items SET title = 'Better job prospects after study', description = 'Study routes chosen with work and career in mind, not only admission.' WHERE kind = 'why' AND sort_order = 13;
UPDATE gateway_items SET title = 'Clearer costs of study and living', description = 'We help you understand fees and living costs before you commit.' WHERE kind = 'why' AND sort_order = 14;
UPDATE gateway_items SET title = 'A path into international careers', description = 'Support that continues beyond the application itself.' WHERE kind = 'why' AND sort_order = 15;
UPDATE gateway_items SET title = 'A fuller life while you study', description = 'Guidance on culture, community and what daily life can look like.' WHERE kind = 'why' AND sort_order = 16;
UPDATE gateway_items SET title = 'Work-study options where they exist', description = 'We explain where you may be able to work while studying.' WHERE kind = 'why' AND sort_order = 17;
UPDATE gateway_items SET title = 'Someone to call when you need help', description = 'A support desk through the process, not only at the start.' WHERE kind = 'why' AND sort_order = 18;
