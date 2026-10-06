const { Pool } = require("pg");

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function makePool() {
  const fs = require("fs");
  try {
    require("dotenv").config({ path: require("path").join(__dirname, ".env"), override: false });
  } catch {
    // Environment variables are enough.
  }
  const host = (process.env.DB_HOST || (fs.existsSync("/var/run/postgresql") ? "/var/run/postgresql" : "127.0.0.1")).trim();
  const socket = host.startsWith("/");
  return new Pool({
    host,
    port: socket ? undefined : Number(process.env.DB_PORT || 5432),
    user: (process.env.DB_USER || "postgres").trim(),
    password: (process.env.DB_PASSWORD || "").trim() || undefined,
    database: (process.env.DB_NAME || "mat77").trim(),
    ssl: false,
  });
}

async function countRows(pool, table) {
  try {
    const result = await pool.query(`SELECT COUNT(*)::int AS n FROM ${table}`);
    return result.rows[0].n;
  } catch {
    return -1;
  }
}

function initialsFromName(name) {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M7";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function dayOffset(daysAgo, hour = 10, minute = 0) {
  const date = new Date();
  date.setUTCHours(hour, minute, 0, 0);
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date.toISOString();
}

async function seedDashboard(pool, notes) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS universities (
      id UUID PRIMARY KEY DEFAULT (md5(random()::text || clock_timestamp()::text)::uuid),
      name VARCHAR(255) NOT NULL,
      country VARCHAR(120),
      city VARCHAR(120),
      website_url TEXT,
      contact_name VARCHAR(255),
      contact_email VARCHAR(255),
      partnership_status partnership_status NOT NULL DEFAULT 'active',
      programs_count INT NOT NULL DEFAULT 0,
      students_placed INT NOT NULL DEFAULT 0,
      notes TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `).catch(() => undefined);

  if ((await countRows(pool, "universities")) === 0) {
    await pool.query(
      `INSERT INTO universities (name, country, city, website_url, contact_name, contact_email, partnership_status, programs_count, students_placed, notes)
       VALUES
         ('University of Amsterdam', 'Netherlands', 'Amsterdam', 'https://www.uva.nl', 'Lotte de Vries', 'partnerships@uva.nl', 'active', 18, 64, 'Core EU gateway partner'),
         ('Makerere University', 'Uganda', 'Kampala', 'https://www.mak.ac.ug', 'Dr. Isaac Muwanga', 'international@mak.ac.ug', 'active', 12, 41, 'East Africa anchor institution'),
         ('University of Nairobi', 'Kenya', 'Nairobi', 'https://www.uonbi.ac.ke', 'Grace Wanjiku', 'global@uonbi.ac.ke', 'active', 9, 27, 'Regional mobility programmes'),
         ('University of Rwanda', 'Rwanda', 'Kigali', 'https://ur.ac.rw', 'Jean Bosco Habimana', 'relations@ur.ac.rw', 'pending', 7, 11, 'New STEM pathway under review'),
         ('University of Burundi', 'Burundi', 'Bujumbura', 'https://www.ub.edu.bi', 'Claudine Ndayisaba', 'cooperation@ub.edu.bi', 'active', 5, 8, 'Foundation scholarship route')`,
    );
    notes.push("universities inserted");
  }

  if ((await countRows(pool, "inquiries")) === 0) {
    const inquiries = [
      ["Amina Mutesi", "amina.mutesi@kivulogistics.com", "Kivu Logistics", "Digital Transformation", "new", "sage", 0, 9, 42],
      ["James Kato", "james.kato@nileventures.com", "Nile Ventures", "Business Advisory", "in_review", "blue", 0, 8, 16],
      ["Sarah Niyonzima", "sarah.n@imara.org", "Imara Foundation", "Impact & Sustainability", "in_review", "lavender", 1, 16, 20],
      ["David Okello", "david@eastlinefoods.com", "Eastline Foods", "Market Entry", "qualified", "gold", 2, 10, 5],
      ["Claire Uwase", "claire.uwase@gmail.com", "Independent", "University Selection", "new", "sage", 0, 11, 8],
      ["Patrick Habimana", "patrick.h@bizicomgroup.com", "Bizicom Group", "IT & Digitalization", "in_review", "gold", 2, 14, 30],
      ["Grace Atieno", "grace.atieno@outlook.com", "Family application", "Visa Support", "new", "blue", 3, 9, 12],
      ["Michael Traore", "m.traore@enoveta.com", "Enoveta Inc", "Capacity Building", "qualified", "lavender", 5, 13, 45],
    ];
    for (const row of inquiries) {
      const [name, email, organisation, interest, status, tone, daysAgo, hour, minute] = row;
      const created = dayOffset(daysAgo, hour, minute);
      const result = await pool.query(
        `INSERT INTO inquiries (name, email, organisation, interest, message, status, source, initials, tone, created_at, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,'website',$7,$8,$9,$9)
         RETURNING id`,
        [name, email, organisation, interest, `${name} reached out about ${interest}.`, status, initialsFromName(name), tone, created],
      );
      await pool.query(
        `INSERT INTO inquiry_activities (inquiry_id, action, detail, created_at)
         VALUES ($1, 'created', 'Inquiry received from public website', $2)`,
        [result.rows[0].id, created],
      );
    }
    notes.push("inquiries inserted");
  }

  if ((await countRows(pool, "analytics_events")) === 0) {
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
    ];
    const trafficShape = [34, 42, 37, 55, 47, 61, 52, 68, 74, 64, 80, 76, 92, 86, 98, 89, 104, 96, 112, 108, 121, 114, 130, 124, 137, 129, 146, 140, 151, 145];
    const rows = [];
    const to = new Date();
    const from = new Date(to.getTime() - 29 * 24 * 60 * 60 * 1000);
    const span = to.getTime() - from.getTime();
    for (const [period, scale] of [["current", 1], ["previous", 0.42]]) {
      const rangeFrom = period === "current" ? from : new Date(from.getTime() - span - 1);
      const rangeTo = period === "current" ? to : new Date(from.getTime() - 1);
      const innerFrom = rangeFrom.getTime() + 60 * 60 * 1000;
      const innerTo = rangeTo.getTime() - 60 * 60 * 1000;
      for (let day = 0; day < trafficShape.length; day += 1) {
        const visits = Math.max(8, Math.round(trafficShape[trafficShape.length - 1 - day] * scale));
        for (let i = 0; i < visits; i += 1) {
          const sourceRoll = i % 100;
          let source = "direct";
          let running = 0;
          for (const [label, share] of sources) {
            running += share;
            if (sourceRoll < running) {
              source = label;
              break;
            }
          }
          const pathMeta = paths[i % paths.length];
          const occurred = new Date(innerTo - (day / 29) * (innerTo - innerFrom) + (i % 50) * 1000).toISOString();
          rows.push([`sess_${period}_${day}_${i}`, pathMeta[0], pathMeta[1], source, 90 + (i % 180), occurred]);
        }
      }
    }
    const chunkSize = 200;
    for (let i = 0; i < rows.length; i += chunkSize) {
      const chunk = rows.slice(i, i + chunkSize);
      const values = chunk.map((_, idx) => {
        const offset = idx * 6;
        return `($${offset + 1},$${offset + 2},$${offset + 3},$${offset + 4}::traffic_source,$${offset + 5}::int,$${offset + 6}::timestamptz)`;
      });
      await pool.query(
        `INSERT INTO analytics_events (session_id, path, page_title, source, duration_seconds, occurred_at)
         VALUES ${values.join(",")}`,
        chunk.flat(),
      );
    }
    notes.push("analytics inserted");
  }

  const admin = await pool.query(`SELECT id FROM users WHERE role = 'administrator' ORDER BY created_at LIMIT 1`);
  if (admin.rows[0] && (await countRows(pool, "notifications")) === 0) {
    await pool.query(
      `INSERT INTO notifications (user_id, title, body, type)
       VALUES
         ($1, 'New inquiry from Amina Mutesi', 'Kivu Logistics asked about Digital Transformation.', 'inquiry'),
         ($1, 'Claire Uwase submitted a gateway request', 'University Selection inquiry needs a first response.', 'inquiry'),
         ($1, 'Weekly audience summary is ready', 'Direct traffic is up 24% this month.', 'analytics')`,
      [admin.rows[0].id],
    );
    notes.push("notifications inserted");
  }
}

const services = [
  ["Consultancy", "We help you decide what to do next - then stay with you while the work is delivered.", "briefcase"],
  ["IT & Digitalization", "We help you choose, set up and use digital tools that staff can actually work with.", "cpu"],
  ["Climate & Environmental sustainability", "We turn climate and environment goals into a plan your organisation can deliver.", "leaf"],
  ["Finance & Banking", "We help you structure money, banking relationships and reporting for growth or stability.", "landmark"],
  ["Insurance services", "We help you understand your risks and arrange cover that matches how you actually operate.", "shield"],
  ["Water, Energy and Mineral Resources", "We advise on water, energy and mineral programmes from planning through delivery.", "droplet"],
  ["Industrialization & Manufacturing", "We help factories and industrial programmes run more clearly, with stronger supply chains.", "factory"],
  ["Infrastructure Development", "We help you plan infrastructure that can be financed, built and maintained.", "hard-hat"],
  ["Transport and Logistics", "We help goods and people move across the region with fewer delays and clearer responsibility.", "truck"],
  ["Real Estate", "We support property development, investment decisions and portfolio choices with a commercial view.", "home"],
  ["Engineering", "We connect technical specialists to the business case, so solutions can be built and run.", "cog"],
  ["Capacity Building", "We train and coach your people so the work continues after the project team leaves.", "users"],
  ["Impact Assessment", "We measure social, economic and environmental results in a way decision-makers can use.", "bar-chart"],
  ["Research & Development (R&D)", "We turn a research question into a pilot, a prototype, or a partnership you can run.", "flask"],
];

const gateway = [
  ["support", "Application Assistance", "We help you prepare applications, essays and documents so files are complete and easy to review.", "file-text", null],
  ["support", "University Selection", "We help you shortlist schools and programmes that match your goals, budget and academic profile.", "graduation-cap", null],
  ["support", "Visa Support", "We guide you through student and related visa steps after an offer is in hand.", "plane", null],
  ["support", "Travel Arrangements", "We help plan flights and timing so departure is organised, not last-minute.", "map-pin", null],
  ["support", "Pre-Departure Briefing", "We brief you on living abroad, what to expect, and how to prepare before you travel.", "calendar", null],
  ["support", "Accommodation Guidance", "We help you understand housing options and what to look for before you arrive.", "building", null],
  ["process", "Free Consultation", "A first meeting to understand your goals, timeline and budget.", null, "01"],
  ["process", "Program Selection", "We agree the universities and opportunities that are a realistic fit.", null, "02"],
  ["process", "Document Preparation", "We help you gather and check the documents each institution needs.", null, "03"],
  ["process", "Application Submission", "Applications go in on time, complete, and in the required format.", null, "04"],
  ["process", "Visa Processing", "After an offer, we support the visa file and next administrative steps.", null, "05"],
  ["process", "Travel & Departure", "We help you plan travel and prepare for arrival.", null, "06"],
  ["why", "Better job prospects after study", "Study routes chosen with work and career in mind, not only admission.", "thumbs-up", null],
  ["why", "Clearer costs of study and living", "We help you understand fees and living costs before you commit.", "dollar-sign", null],
  ["why", "A path into international careers", "Support that continues beyond the application itself.", "briefcase", null],
  ["why", "A fuller life while you study", "Guidance on culture, community and what daily life can look like.", "users", null],
  ["why", "Work-study options where they exist", "We explain where you may be able to work while studying.", "clock", null],
  ["why", "Someone to call when you need help", "A support desk through the process, not only at the start.", "handshake", null],
];

async function seedContent() {
  const pool = makePool();
  const notes = [];

  try {
    if ((await countRows(pool, "services")) === 0) {
      for (const [index, service] of services.entries()) {
        await pool.query(
          `INSERT INTO services (name, slug, description, icon, sort_order)
           VALUES ($1,$2,$3,$4,$5)`,
          [service[0], slugify(service[0]), service[1], service[2], index + 1],
        );
      }
      notes.push("services inserted");
    }

    if ((await countRows(pool, "gateway_items")) === 0) {
      for (const [index, item] of gateway.entries()) {
        await pool.query(
          `INSERT INTO gateway_items (kind, title, description, icon, step_number, sort_order)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [item[0], item[1], item[2], item[3], item[4], index + 1],
        );
      }
      notes.push("gateway inserted");
    }

    if ((await countRows(pool, "website_partners")) === 0) {
      await pool.query(
        `INSERT INTO website_partners (name, website_url, sort_order)
         VALUES
           ('Sanlam - Allianz', 'https://rw.sanlamallianz.com/', 1),
           ('Bizicom Group', 'https://bizicomgroup.com/', 2),
           ('Enoveta Inc', 'https://enoveta.com', 3)`,
      );
      notes.push("partners inserted");
    }

    if ((await countRows(pool, "offices")) === 0) {
      await pool.query(
        `INSERT INTO offices (country, label, phone, email, is_liaison, sort_order)
         VALUES
           ('Uganda', 'UGANDA', '+256794472279', 'hello@mat77.com', FALSE, 1),
           ('Burundi', 'BURUNDI', '+25766340966', 'hello@mat77.com', FALSE, 2),
           ('Rwanda', 'RWANDA', '+250735773789', 'hello@mat77.com', FALSE, 3),
           ('Netherlands', 'Liaison: Netherlands', '+31685818238', 'hello@mat77.com', TRUE, 4)`,
      );
      notes.push("offices inserted");
    }

    if ((await countRows(pool, "company_stats")) === 0) {
      await pool.query(
        `INSERT INTO company_stats (label, value, emoji, sort_order)
         VALUES
           ('Students Supported', '5,000+', 'graduation-cap', 1),
           ('University Partners', '200+', 'landmark', 2),
           ('Countries Reached', '65+', 'globe', 3)`,
      );
      notes.push("stats inserted");
    }

    await seedDashboard(pool, notes);

    try {
      const { seedDatabase } = await import("./dist/db/seed.js");
      await seedDatabase();
      notes.push("website copy refreshed");
    } catch (error) {
      notes.push(`copy refresh skipped: ${error && error.message ? error.message : error}`);
    }

    const summary = notes.length ? notes.join(", ") : "content already present";
    console.log(summary);
    return summary;
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  seedContent().catch((error) => {
    console.error(error && error.message ? error.message : error);
    process.exit(1);
  });
}

module.exports = { seedContent };
