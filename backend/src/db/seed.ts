import bcrypt from "bcryptjs";
import { config } from "../config.js";
import { pool, query } from "./pool.js";
import { initialsFromName } from "../lib/http.js";
import { northSeedRows, southSupportSeedRows } from "./serviceCopy.js";

const services = northSeedRows();
const pages = [
  ["home", "Home", "MAT77 Corporate Group", "Global|Solutions", "We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.", 1],
  ["about", "About", "Who we are", "About|Our Work", "MAT77 Ltd is a corporate group with two wings that work together.\n\nWing North South supports organisations. We sit with leadership, look at how the work actually runs, and help you choose a path that can be staffed, funded and explained to a board. That may be consultancy, digital systems, finance, climate work, infrastructure, or another sector service. The aim is the same: a plan you can deliver, not a report that sits unread.\n\nWing South North supports people. We guide students, professionals and families from the first conversation through university choice, applications, visas, travel and arrival. The process is organised so you know what happens next, what it costs, and who to call.\n\nWe work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands. That mix matters. You have a local contact who understands the region, and a route into European partners, universities and markets.\n\nWe stay with the work after the first workshop. Training, handover and a named contact are part of how we operate, so the programme does not collapse when a consultant leaves the room.\n\nIf you already know what you need, contact the office in the footer. If you are not sure yet, start with a short conversation. We will tell you plainly whether we are the right partner.", 2],
  ["services", "Services", "What we offer", "Our|Services", "MAT77 offers two kinds of service. Choose the wing that matches what you need. You can always change your mind after you read a page, or write to us if you are not sure.\n\nWing North South is for organisations. It covers consultancy, digital work, finance, climate, infrastructure and the other sector services listed on that page. We sit with leadership, look at how the work actually runs, and stay through delivery.\n\nWing South North is for students, professionals and families who want to study or move abroad. It covers university choice, applications, visas, travel and arrival. The process is organised so you know what happens next, what it costs, and who to call.\n\nEach service page is written in clear paragraphs. We do not hide the work behind slogans. If a page is not the right fit, the next page or the contact form is one click away.", 3],
  ["gateway", "Wing South North", "For students and professionals", "Wing South|North", "These services are for students, professionals and families. We stay with you from the first conversation through applications, visas, travel and the first weeks after you arrive.\n\nOpen a service to read how that step works, what you will need, and what we handle with you. The process below the list shows the order of work, so you can see the whole path before you start.\n\nWe work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands. That mix matters: you have a local contact, and a route into universities and partners abroad.", 4],
  ["partners", "Partners", "Who we work with", "Our Partners", "We work with a small number of organisations so clients receive work they can trust.\n\nA partner on this page is someone we collaborate with on delivery, introductions or shared programmes. If you want to work with us, write through Contact and we will tell you how a partnership usually starts.", 5],
  ["contact", "Contact", "Start a conversation", "Let's Talk", "Tell us what you need in a few lines. Name the wing if you already know it: North South for organisations, or South North for study and career pathways.\n\nThe MAT77 team will respond. You can also call or email the office listed on this page or in the footer. A short, clear message is enough to start.", 6],
  ["north-south", "Wing North South", "For organisations", "Wing North|South", "These services are for companies, public bodies and programmes that need a partner in East Africa and internationally.\n\nEach card tells you who the service is for and what you can expect. Open it for the full page: how the work runs, what to have ready, and what we will not do.\n\nIf you already know the service you need, open it and write to us from that page. If you are not sure, start with Consultancy or send a short message on Contact.", 7],
];

const gatewaySupport = southSupportSeedRows();

const gatewayProcess = [
  ["process", "Free Consultation", "A first meeting to understand your goals, timeline and budget.", null, "01"],
  ["process", "Program Selection", "We agree the universities and opportunities that are a realistic fit.", null, "02"],
  ["process", "Document Preparation", "We help you gather and check the documents each institution needs.", null, "03"],
  ["process", "Application Submission", "Applications go in on time, complete, and in the required format.", null, "04"],
  ["process", "Visa Processing", "After an offer, we support the visa file and next administrative steps.", null, "05"],
  ["process", "Travel & Departure", "We help you plan travel and prepare for arrival.", null, "06"],
];

const gatewayWhy = [
  ["why", "Better job prospects after study", "Study routes chosen with work and career in mind, not only admission.", "thumbs-up", null],
  ["why", "Clearer costs of study and living", "We help you understand fees and living costs before you commit.", "dollar-sign", null],
  ["why", "A path into international careers", "Support that continues beyond the application itself.", "briefcase", null],
  ["why", "A fuller life while you study", "Guidance on culture, community and what daily life can look like.", "users", null],
  ["why", "Work-study options where they exist", "We explain where you may be able to work while studying.", "clock", null],
  ["why", "Someone to call when you need help", "A support desk through the process, not only at the start.", "handshake", null],
];

function slugify(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function dayOffset(daysAgo: number, hour = 10, minute = 0) {
  const date = new Date();
  date.setUTCHours(hour, minute, 0, 0);
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date.toISOString();
}

function seedOccurredAt(daysAgo: number, index: number, period: "current" | "previous") {
  const to = new Date();
  const from = new Date(to.getTime() - 29 * 24 * 60 * 60 * 1000);
  const span = to.getTime() - from.getTime();
  const rangeFrom = period === "current" ? from : new Date(from.getTime() - span - 1);
  const rangeTo = period === "current" ? to : new Date(from.getTime() - 1);
  const inset = 60 * 60 * 1000;
  const innerFrom = rangeFrom.getTime() + inset;
  const innerTo = rangeTo.getTime() - inset;
  return new Date(innerTo - (daysAgo / 29) * (innerTo - innerFrom) + (index % 50) * 1000).toISOString();
}

async function seedAnalytics() {
  await query(`DELETE FROM analytics_events`);

  const paths = [
    ["/services", "Services"],
    ["/", "Home"],
    ["/gateway", "Our gateway"],
    ["/about", "About Mat77"],
    ["/partners", "Partners"],
    ["/contact", "Contact"],
  ];
  const sources = [
    ["direct", 68],
    ["organic", 19],
    ["social", 9],
    ["referral", 4],
  ] as const;
  const trafficShape = [34, 42, 37, 55, 47, 61, 52, 68, 74, 64, 80, 76, 92, 86, 98, 89, 104, 96, 112, 108, 121, 114, 130, 124, 137, 129, 146, 140, 151, 145];
  const rows: unknown[][] = [];

  const pushPeriod = (period: "current" | "previous", scale: number) => {
    for (let day = 0; day < trafficShape.length; day++) {
      const visits = Math.max(8, Math.round(trafficShape[trafficShape.length - 1 - day] * scale));
      for (let i = 0; i < visits; i++) {
        const sourceRoll = i % 100;
        let source: string = "direct";
        let running = 0;
        for (const [label, share] of sources) {
          running += share;
          if (sourceRoll < running) {
            source = label;
            break;
          }
        }
        const pathMeta = paths[i % paths.length];
        rows.push([
          `sess_${period}_${day}_${i}`,
          pathMeta[0],
          pathMeta[1],
          source,
          90 + (i % 180),
          seedOccurredAt(day, i, period),
        ]);
      }
    }
  };

  pushPeriod("current", 1);
  pushPeriod("previous", 0.42);

  const chunkSize = 200;
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const values = chunk.map((_, idx) => {
      const offset = idx * 6;
      return `($${offset + 1},$${offset + 2},$${offset + 3},$${offset + 4}::traffic_source,$${offset + 5}::int,$${offset + 6}::timestamptz)`;
    });
    await query(
      `INSERT INTO analytics_events (session_id, path, page_title, source, duration_seconds, occurred_at)
       VALUES ${values.join(",")}`,
      chunk.flat(),
    );
  }
}

async function ensureServiceColumns() {
  await query(`ALTER TABLE services ADD COLUMN IF NOT EXISTS headline TEXT`);
  await query(`ALTER TABLE services ADD COLUMN IF NOT EXISTS body TEXT`);
  await query(`ALTER TABLE services ADD COLUMN IF NOT EXISTS highlights TEXT`);
  await query(`ALTER TABLE services ADD COLUMN IF NOT EXISTS image_url TEXT`);
}

async function refreshPublicCopy() {
  await ensureServiceColumns();

  for (const page of pages) {
    await query(
      `INSERT INTO website_pages (slug, title, eyebrow, headline, body, status, sort_order)
       VALUES ($1,$2,$3,$4,$5,'published',$6)
       ON CONFLICT (slug) DO UPDATE SET
         title = EXCLUDED.title,
         eyebrow = EXCLUDED.eyebrow,
         headline = EXCLUDED.headline,
         body = CASE WHEN length(coalesce(website_pages.body, '')) < length(EXCLUDED.body) THEN EXCLUDED.body ELSE website_pages.body END,
         updated_at = NOW()`,
      [page[0], page[1], page[2], page[3], page[4], page[5]],
    );
  }

  const settings = [
    ["company_name", "MAT77 Ltd."],
    ["legal_name", "MAT77 Ltd."],
    ["email", "hello@mat77.com"],
    [
      "tagline",
      "We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.",
    ],
    ["motto", "MAT77 Corporate Group"],
    [
      "about_mission",
      "We work from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands, so you have a local contact and an international network.",
    ],
    [
      "about_highlights",
      "Local offices, international reach|Clear advice and practical delivery|Education pathways through Wing South North|A named contact after the first meeting",
    ],
  ] as const;

  for (const [key, value] of settings) {
    await query(
      `INSERT INTO site_settings (key, value) VALUES ($1, $2)
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
      [key, value],
    );
  }

  await query(
    `UPDATE company_stats
     SET emoji = CASE
       WHEN emoji ~ '^[a-z0-9-]+$' THEN emoji
       WHEN label ILIKE '%student%' THEN 'graduation-cap'
       WHEN label ILIKE '%universit%' OR label ILIKE '%partner%' THEN 'landmark'
       WHEN label ILIKE '%countr%' OR label ILIKE '%reach%' THEN 'globe'
       WHEN label ILIKE '%office%' THEN 'building'
       ELSE 'briefcase'
     END,
     updated_at = NOW()
     WHERE emoji IS NULL OR emoji !~ '^[a-z0-9-]+$'`,
  );

  for (const service of services) {
    try {
      await query(
        `UPDATE services
         SET description = CASE
               WHEN length(coalesce(description, '')) < length($2::text) THEN $2
               ELSE description
             END,
             headline = CASE
               WHEN headline IS NULL OR btrim(headline) = '' OR headline = name THEN $3
               ELSE headline
             END,
             body = CASE
               WHEN body IS NULL OR btrim(body) = '' THEN $4
               WHEN length(coalesce(body, '')) < 500 THEN $4
               WHEN btrim(body) = btrim(coalesce(description, '')) THEN $4
               WHEN length(coalesce(body, '')) < length($4::text) THEN $4
               ELSE body
             END,
             highlights = CASE
               WHEN highlights IS NULL OR btrim(coalesce(highlights, '')) = '' THEN $5
               WHEN length(coalesce(highlights, '')) < 20 THEN $5
               WHEN length(coalesce(highlights, '')) < length($5::text) THEN $5
               ELSE highlights
             END,
             updated_at = NOW()
         WHERE slug = $1 OR name = $6`,
        [slugify(service[0]), service[1], service[3], service[4], service[5], service[0]],
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`Service copy refresh skipped for ${service[0]}: ${message}`);
      await query(
        `UPDATE services SET description = $2, updated_at = NOW() WHERE slug = $1 OR name = $3`,
        [slugify(service[0]), service[1], service[0]],
      ).catch(() => undefined);
    }
  }

  const gatewayItems = [...gatewaySupport, ...gatewayProcess, ...gatewayWhy];
  for (const [index, item] of gatewayItems.entries()) {
    await query(
      `UPDATE gateway_items
       SET title = $2,
           description = CASE
             WHEN length(coalesce(description, '')) < 500 THEN $3
             WHEN length(coalesce(description, '')) < length($3::text) THEN $3
             ELSE description
           END,
           icon = $4, step_number = $5, updated_at = NOW()
       WHERE kind = $1 AND (title = $2 OR sort_order = $6)`,
      [item[0], item[1], item[2], item[3], item[4], index + 1],
    );
  }
}

async function countRows(table: string) {
  const result = await query<{ n: number }>(`SELECT COUNT(*)::int AS n FROM ${table}`);
  return result.rows[0]?.n ?? 0;
}

async function insertWebsiteContent(adminId: string | null) {
  for (const page of pages) {
    await query(
      `INSERT INTO website_pages (slug, title, eyebrow, headline, body, status, sort_order, updated_by)
       VALUES ($1,$2,$3,$4,$5,'published',$6,$7)
       ON CONFLICT (slug) DO NOTHING`,
      [page[0], page[1], page[2], page[3], page[4], page[5], adminId],
    );
  }

  if ((await countRows("services")) === 0) {
    for (const [index, service] of services.entries()) {
      try {
        await query(
          `INSERT INTO services (name, slug, description, headline, body, highlights, icon, sort_order)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
           ON CONFLICT (slug) DO NOTHING`,
          [service[0], slugify(service[0]), service[1], service[3], service[4], service[5], service[2], index + 1],
        );
      } catch {
        await query(
          `INSERT INTO services (name, slug, description, icon, sort_order)
           VALUES ($1,$2,$3,$4,$5)
           ON CONFLICT (slug) DO NOTHING`,
          [service[0], slugify(service[0]), service[1], service[2], index + 1],
        );
      }
    }
  }

  if ((await countRows("gateway_items")) === 0) {
    const gatewayItems = [...gatewaySupport, ...gatewayProcess, ...gatewayWhy];
    for (const [index, item] of gatewayItems.entries()) {
      await query(
        `INSERT INTO gateway_items (kind, title, description, icon, step_number, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [item[0], item[1], item[2], item[3], item[4], index + 1],
      );
    }
  }

  if ((await countRows("website_partners")) === 0) {
    await query(
      `INSERT INTO website_partners (name, website_url, sort_order)
       VALUES
         ('Sanlam - Allianz', 'https://rw.sanlamallianz.com/', 1),
         ('Bizicom Group', 'https://bizicomgroup.com/', 2),
         ('Enoveta Inc', 'https://enoveta.com', 3)`,
    );
  }

  if ((await countRows("offices")) === 0) {
    await query(
      `INSERT INTO offices (country, label, phone, email, is_liaison, sort_order)
       VALUES
         ('Uganda', 'UGANDA', '+256794472279', 'hello@mat77.com', FALSE, 1),
         ('Burundi', 'BURUNDI', '+25766340966', 'hello@mat77.com', FALSE, 2),
         ('Rwanda', 'RWANDA', '+250735773789', 'hello@mat77.com', FALSE, 3),
         ('Netherlands', 'Liaison: Netherlands', '+31685818238', 'hello@mat77.com', TRUE, 4)`,
    );
  }

  if ((await countRows("company_stats")) === 0) {
    await query(
      `INSERT INTO company_stats (label, value, emoji, sort_order)
       VALUES
         ('Students Supported', '5,000+', 'graduation-cap', 1),
         ('University Partners', '200+', 'landmark', 2),
         ('Countries Reached', '65+', 'globe', 3)`,
    );
  }
}

export async function seedDatabase() {
  const existing = await query<{ count: string }>("SELECT COUNT(*)::text AS count FROM users");
  const serviceCount = await query<{ count: string }>("SELECT COUNT(*)::text AS count FROM services");
  const userN = Number(existing.rows[0]?.count ?? 0);
  const serviceN = Number(serviceCount.rows[0]?.count ?? 0);

  if (userN > 0 && serviceN > 0) {
    await refreshPublicCopy();
    await seedAnalytics();
    console.log("Database already seeded - website copy refreshed");
    return;
  }

  if (userN > 0 && serviceN === 0) {
    const admin = await query<{ id: string }>("SELECT id FROM users ORDER BY created_at LIMIT 1");
    await insertWebsiteContent(admin.rows[0]?.id ?? null);
    await refreshPublicCopy();
    console.log("Website content seeded");
    return;
  }

  const passwordHash = await bcrypt.hash(config.seed.adminPassword, 12);
  const admin = await query<{ id: string }>(
    `INSERT INTO users (email, password_hash, full_name, initials, role, status, job_title)
     VALUES ($1, $2, $3, $4, 'administrator', 'active', 'Administrator')
     RETURNING id`,
    [
      config.seed.adminEmail.toLowerCase(),
      passwordHash,
      config.seed.adminName,
      initialsFromName(config.seed.adminName),
    ],
  );
  const adminId = admin.rows[0].id;

  await query(
    `INSERT INTO users (email, password_hash, full_name, initials, role, status, job_title)
     VALUES
       ($1, $2, 'Sarah Niyonzima', 'SN', 'editor', 'active', 'Student support'),
       ($3, $2, 'James Kato', 'JK', 'viewer', 'invited', 'Partnerships')`,
    ["sarah@mat77.com", passwordHash, "james@mat77.com"],
  );

  await insertWebsiteContent(adminId);

  await query(
    `INSERT INTO universities (name, country, city, website_url, contact_name, contact_email, partnership_status, programs_count, students_placed, notes)
     VALUES
       ('University of Amsterdam', 'Netherlands', 'Amsterdam', 'https://www.uva.nl', 'Lotte de Vries', 'partnerships@uva.nl', 'active', 18, 64, 'Core EU gateway partner'),
       ('Makerere University', 'Uganda', 'Kampala', 'https://www.mak.ac.ug', 'Dr. Isaac Muwanga', 'international@mak.ac.ug', 'active', 12, 41, 'East Africa anchor institution'),
       ('University of Nairobi', 'Kenya', 'Nairobi', 'https://www.uonbi.ac.ke', 'Grace Wanjiku', 'global@uonbi.ac.ke', 'active', 9, 27, 'Regional mobility programmes'),
       ('University of Rwanda', 'Rwanda', 'Kigali', 'https://ur.ac.rw', 'Jean Bosco Habimana', 'relations@ur.ac.rw', 'pending', 7, 11, 'New STEM pathway under review'),
       ('University of Burundi', 'Burundi', 'Bujumbura', 'https://www.ub.edu.bi', 'Claudine Ndayisaba', 'cooperation@ub.edu.bi', 'active', 5, 8, 'Foundation scholarship route')`,
  );

  await query(
    `INSERT INTO site_settings (key, value) VALUES
       ('company_name', 'MAT77 Ltd.'),
       ('legal_name', 'Mat77 Inc.'),
       ('tagline', 'We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.'),
       ('email', 'hello@mat77.com'),
       ('motto', 'MAT77 Corporate Group')`,
  );

  await query(
    `INSERT INTO workspace_settings (key, value) VALUES
       ('general', '{"workspaceName":"MAT77 Ltd.","timezone":"Africa/Kigali","dateFormat":"MMM d, yyyy"}'::jsonb),
       ('notifications', '{"inquiryAlerts":true,"weeklyDigest":true,"partnerUpdates":true}'::jsonb),
       ('branding', '{"accent":"#2d7a3a","theme":"editorial"}'::jsonb)`,
  );

  const inquiries = [
    ["Amina Mutesi", "amina.mutesi@kivulogistics.com", "Kivu Logistics", "Digital Transformation", "new", "sage", 0, 9, 42],
    ["James Kato", "james.kato@nileventures.com", "Nile Ventures", "Business Advisory", "in_review", "blue", 0, 8, 16],
    ["Sarah Niyonzima", "sarah.n@imara.org", "Imara Foundation", "Impact & Sustainability", "in_review", "lavender", 1, 16, 20],
    ["David Okello", "david@eastlinefoods.com", "Eastline Foods", "Market Entry", "qualified", "gold", 2, 10, 5],
    ["Claire Uwase", "claire.uwase@gmail.com", "Independent", "University Selection", "new", "sage", 0, 11, 8],
    ["Patrick Habimana", "patrick.h@bizicomgroup.com", "Bizicom Group", "IT & Digitalization", "in_review", "gold", 2, 14, 30],
    ["Grace Atieno", "grace.atieno@outlook.com", "Family application", "Visa Support", "new", "blue", 3, 9, 12],
    ["Michael Traore", "m.traore@enoveta.com", "Enoveta Inc", "Capacity Building", "qualified", "lavender", 5, 13, 45],
  ] as const;

  for (const row of inquiries) {
    const [name, email, organisation, interest, status, tone, daysAgo, hour, minute] = row;
    const created = dayOffset(daysAgo, hour, minute);
    const result = await query<{ id: string }>(
      `INSERT INTO inquiries (name, email, organisation, interest, message, status, source, initials, tone, created_at, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,'website',$7,$8,$9,$9)
       RETURNING id`,
      [
        name,
        email,
        organisation,
        interest,
        `${name} reached out about ${interest}.`,
        status,
        initialsFromName(name),
        tone,
        created,
      ],
    );
    await query(
      `INSERT INTO inquiry_activities (inquiry_id, action, detail, created_at)
       VALUES ($1, 'created', 'Inquiry received from public website', $2)`,
      [result.rows[0].id, created],
    );
  }

  await query(
    `INSERT INTO notifications (user_id, title, body, type)
     VALUES
       ($1, 'New inquiry from Amina Mutesi', 'Kivu Logistics asked about Digital Transformation.', 'inquiry'),
       ($1, 'Claire Uwase submitted a gateway request', 'University Selection inquiry needs a first response.', 'inquiry'),
       ($1, 'Weekly audience summary is ready', 'Direct traffic is up 24% this month.', 'analytics')`,
    [adminId],
  );

  await seedAnalytics();
  console.log(`Seeded admin ${config.seed.adminEmail} / ${config.seed.adminPassword}`);
}

if (process.argv[1] && pathFromArg()) {
  seedDatabase()
    .then(async () => {
      await pool.end();
    })
    .catch(async (error) => {
      console.error(error);
      await pool.end();
      process.exit(1);
    });
}

function pathFromArg() {
  try {
    const arg = process.argv[1] ?? "";
    return arg.replace(/\\/g, "/").endsWith("/seed.ts") || arg.replace(/\\/g, "/").endsWith("/seed.js");
  } catch {
    return false;
  }
}
