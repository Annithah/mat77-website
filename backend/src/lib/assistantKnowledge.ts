import { query } from "../db/pool.js";
import { northSeedRows, southSupportSeedRows } from "../db/serviceCopy.js";

export type KnowledgeChunk = {
  id: string;
  title: string;
  text: string;
};

const BASE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "who",
    title: "Who MAT77 is",
    text: `MAT77 Ltd. is a corporate group with two service wings. Wing North South helps organisations deliver complex work. Wing South North helps students, professionals and families take up study and career opportunities abroad.

The group works from offices in Uganda, Burundi and Rwanda, with a liaison desk in the Netherlands. That mix means a local contact who understands East Africa, and a route into European partners, universities and markets.

The company name on the site is MAT77 Ltd. The legal name is Mat77 Inc. The motto is MAT77 Corporate Group.

Public pages: Home, About, Services, Wing North South, Wing South North, Partners, and Contact.

Email: hello@mat77.com
The enquiry form is only on the Contact page.`,
  },
  {
    id: "wings",
    title: "The two wings",
    text: `Visitors start on Services, then choose a wing.

Wing North South is for companies, public bodies and programmes. It covers consultancy, IT and digitalization, climate and environment, finance and banking, insurance, water energy and minerals, industrialization, infrastructure, transport and logistics, real estate, engineering, capacity building, impact assessment, and research and development.

Wing South North is for students, professionals and families. It covers university selection, application assistance, visa support, travel arrangements, pre-departure briefing, and accommodation guidance.

You do not need to know the exact service before writing. Name the wing if you can. If you cannot, write the problem in a few lines.`,
  },
  {
    id: "contact",
    title: "How to contact MAT77",
    text: `The contact form is only on the Contact page.

Email once: hello@mat77.com

Offices and phones:
- Uganda: +256794472279
- Burundi: +25766340966
- Rwanda: +250735773789
- Netherlands liaison desk: +31685818238

Write a short note: what you need, a timeline if you have one, and any budget range you can share. The first conversation is to see whether MAT77 is the right partner. It is not a paid project yet.`,
  },
  {
    id: "promises",
    title: "What MAT77 will and will not promise",
    text: `MAT77 will not promise a visa, an admission, a loan, a certification, or a project outcome it does not control. Completeness of a file is the job. The decision of a school, consulate, bank, insurer or contractor remains theirs.

Fees are agreed in writing. MAT77 will not hide a fee inside a brochure.

If MAT77 is not the right firm, the first conversation should say so.`,
  },
  {
    id: "study-path",
    title: "Study abroad path",
    text: `Usual order for Wing South North:
1. University Selection — a shortlist you can explain at home.
2. Application Assistance — a complete file, not a last-minute pack.
3. Visa Support — after an offer is in hand. MAT77 does not promise a visa.
4. Travel Arrangements — dates that fit visa and term.
5. Pre-Departure Briefing — what to expect before you travel.
6. Accommodation Guidance — housing options compared to budget.

Parents can sit in the same conversation. You can enter later if you already have an offer.

Process steps on the site: Free Consultation, Program Selection, Document Preparation, Application Submission, Visa Processing, Travel & Departure.

Families often care about job prospects after study, clearer costs, international careers, daily life abroad, work-study where it exists, and having someone to call.`,
  },
  {
    id: "org-path",
    title: "Organisation path",
    text: `If the problem is still being named, start with Consultancy. If you already know the sector, open that page: digital tools, finance, climate, infrastructure, industry, transport, real estate, engineering, insurance, water energy and minerals, capacity building, impact assessment, or research.

Every organisation brief should receive a named person, a path that can be staffed, and support after the first meeting.

Selected partners named on the site include Sanlam – Allianz, Bizicom Group, and Enoveta Inc.`,
  },
];

function slugify(value: string) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function clip(value: unknown, max = 8000) {
  const text = String(value || "")
    .replace(/\r/g, "")
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}…`;
}

async function firstWorkingQuery(attempts: string[]) {
  let lastError: unknown;
  for (const sql of attempts) {
    try {
      return await query(sql);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Database query failed");
}

function fullSiteCopy(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [...BASE_CHUNKS];

  for (const [name, description, , headline, body, highlights] of northSeedRows()) {
    const slug = slugify(String(name));
    chunks.push({
      id: `north-${slug}`,
      title: `Wing North South · ${name}`,
      text: [
        headline,
        description,
        highlights ? `Highlights: ${String(highlights).split("|").join("; ")}` : "",
        clip(body, 12000),
        `Open this service in Wing North South.`,
      ]
        .filter(Boolean)
        .join("\n\n"),
    });
  }

  for (const row of southSupportSeedRows()) {
    const title = String(row[1] || "");
    chunks.push({
      id: `south-${slugify(title)}`,
      title: `Wing South North · ${title}`,
      text: `${clip(row[2], 12000)}\n\nOpen this service in Wing South North.`,
    });
  }

  return chunks;
}

let cache: { at: number; chunks: KnowledgeChunk[] } | null = null;

export async function loadKnowledgeChunks(): Promise<KnowledgeChunk[]> {
  if (cache && Date.now() - cache.at < 60_000) return cache.chunks;
  const chunks = fullSiteCopy();
  const seen = new Set(chunks.map((chunk) => chunk.id));

  try {
    const [settings, offices, pages, stats] = await Promise.all([
      firstWorkingQuery([`SELECT key, value FROM site_settings`]),
      firstWorkingQuery([`SELECT country, label, phone, email, is_liaison FROM offices ORDER BY sort_order`]),
      firstWorkingQuery([
        `SELECT slug, title, headline, body FROM website_pages WHERE status = 'published' ORDER BY sort_order`,
      ]),
      firstWorkingQuery([`SELECT label, value FROM company_stats ORDER BY sort_order`]),
    ]);

    const settingMap = Object.fromEntries(settings.rows.map((row) => [row.key, row.value]));
    if (settingMap.tagline || settingMap.about_mission) {
      chunks.push({
        id: "settings",
        title: "How MAT77 describes itself",
        text: [settingMap.company_name, settingMap.legal_name, settingMap.tagline, settingMap.about_mission, settingMap.email]
          .filter(Boolean)
          .join("\n"),
      });
    }

    if (offices.rows.length) {
      chunks.push({
        id: "offices",
        title: "Offices and phones from the live site",
        text: offices.rows
          .map((row) => `${row.country}${row.is_liaison ? " (liaison desk)" : ""}: ${row.phone}${row.email ? ` · ${row.email}` : ""}`)
          .join("\n"),
      });
    }

    if (stats.rows.length) {
      chunks.push({
        id: "stats",
        title: "Figures shown on the site",
        text: stats.rows.map((row) => `${row.label}: ${row.value}`).join("\n"),
      });
    }

    for (const row of pages.rows) {
      const id = `page-${row.slug}`;
      if (seen.has(id)) continue;
      chunks.push({
        id,
        title: `Website page · ${row.title}`,
        text: `${row.headline || row.title}\n${clip(row.body, 8000)}`,
      });
      seen.add(id);
    }

    await overlayLiveServices(chunks);
    await overlayLiveGateway(chunks);
    await overlayLivePartners(chunks);
  } catch {
    // Full static copy is enough if the database is briefly down.
  }

  cache = { at: Date.now(), chunks };
  return chunks;
}

function replaceChunk(chunks: KnowledgeChunk[], next: KnowledgeChunk, aliases: string[] = []) {
  const drop = new Set([next.id, ...aliases]);
  for (let index = chunks.length - 1; index >= 0; index -= 1) {
    if (drop.has(chunks[index].id)) chunks.splice(index, 1);
  }
  chunks.push(next);
}

function pickRicherText(live: string, seed: string) {
  if (live.length >= Math.max(400, seed.length * 0.6)) return live;
  return seed || live;
}

async function overlayLiveServices(chunks: KnowledgeChunk[]) {
  try {
    const result = await firstWorkingQuery([
      `SELECT name, slug, description, headline, body, highlights FROM services WHERE is_active = TRUE ORDER BY sort_order`,
      `SELECT name, slug, description, name AS headline, description AS body, NULL AS highlights FROM services WHERE is_active = TRUE ORDER BY sort_order`,
    ]);
    for (const row of result.rows) {
      const slug = String(row.slug || slugify(row.name));
      const seedId = `north-${slugify(row.name)}`;
      const seed = chunks.find((chunk) => chunk.id === seedId || chunk.id === `north-${slug}`);
      const live = [
        row.headline,
        row.description,
        row.highlights ? `Highlights: ${String(row.highlights).split("|").join("; ")}` : "",
        clip(row.body, 12000),
        `Open this service in Wing North South.`,
      ]
        .filter(Boolean)
        .join("\n\n");
      replaceChunk(
        chunks,
        {
          id: `north-${slug}`,
          title: `Wing North South · ${row.name}`,
          text: pickRicherText(live, seed?.text || ""),
        },
        [seedId],
      );
    }
  } catch {
    // Seed essays remain if live services cannot be read.
  }
}

async function overlayLiveGateway(chunks: KnowledgeChunk[]) {
  try {
    const result = await firstWorkingQuery([
      `SELECT kind, title, description FROM gateway_items WHERE is_active = TRUE ORDER BY sort_order`,
    ]);
    const process: string[] = [];
    const why: string[] = [];
    for (const row of result.rows) {
      if (row.kind === "support") {
        const slug = slugify(row.title);
        const seedId = `south-${slug}`;
        const seed = chunks.find((chunk) => chunk.id === seedId);
        const live = `${clip(row.description, 12000)}\n\nOpen this service in Wing South North.`;
        replaceChunk(
          chunks,
          {
            id: seedId,
            title: `Wing South North · ${row.title}`,
            text: pickRicherText(live, seed?.text || ""),
          },
          [seedId],
        );
      } else if (row.kind === "process") {
        process.push(`${row.title}: ${String(row.description || "").slice(0, 400)}`);
      } else if (row.kind === "why") {
        why.push(`${row.title}: ${String(row.description || "").slice(0, 400)}`);
      }
    }
    if (process.length) {
      replaceChunk(chunks, { id: "south-process", title: "Wing South North · process on the site", text: process.join("\n") });
    }
    if (why.length) {
      replaceChunk(chunks, { id: "south-why", title: "Why families use Wing South North", text: why.join("\n") });
    }
  } catch {
    // Seed essays remain if live gateway copy cannot be read.
  }
}

async function overlayLivePartners(chunks: KnowledgeChunk[]) {
  try {
    const result = await firstWorkingQuery([
      `SELECT name FROM website_partners WHERE is_active = TRUE ORDER BY sort_order`,
    ]);
    if (!result.rows.length) return;
    replaceChunk(chunks, {
      id: "partners",
      title: "Partners named on the website",
      text: `Partners listed on the Partners page: ${result.rows.map((row) => row.name).join(", ")}.`,
    });
  } catch {
    // Optional overlay.
  }
}

const STOP = new Set([
  "the",
  "and",
  "for",
  "you",
  "your",
  "our",
  "are",
  "is",
  "what",
  "how",
  "can",
  "with",
  "this",
  "that",
  "have",
  "from",
  "about",
  "please",
  "want",
  "need",
  "tell",
  "does",
  "who",
  "why",
  "any",
  "all",
  "actually",
  "really",
  "just",
  "like",
]);

function tokens(value: string) {
  return String(value || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .map((word) => (word.length > 4 && word.endsWith("s") ? word.slice(0, -1) : word))
    .filter((word) => word.length > 2 && !STOP.has(word));
}

function compactKey(value: string) {
  return String(value || "")
    .toLowerCase()
    .replace(/r-and-d|randd|r-d/g, "rd")
    .replace(/[^a-z0-9]+/g, "");
}

function matchesPage(chunk: KnowledgeChunk, path: string, pathSlug: string) {
  if (!pathSlug || pathSlug === "services") return false;
  if (chunk.id === `north-${pathSlug}` || chunk.id === `south-${pathSlug}` || chunk.id === `page-${pathSlug}`) return true;
  if (chunk.id.endsWith(`-${pathSlug}`)) return true;
  const slugKey = compactKey(pathSlug);
  const chunkKey = compactKey(chunk.id.replace(/^(north|south|page)-/, ""));
  if (slugKey.length > 8 && chunkKey.length > 8 && (chunkKey.includes(slugKey) || slugKey.includes(chunkKey))) return true;
  if (pathSlug === "about" && (chunk.id === "page-about" || chunk.id === "who")) return true;
  if (pathSlug === "partners" && chunk.id === "partners") return true;
  if (pathSlug === "contact" && (chunk.id === "contact" || chunk.id === "offices")) return true;
  if (path.endsWith("/north-south") && pathSlug === "north-south") return chunk.id === "org-path" || chunk.id === "wings";
  if (path.endsWith("/south-north") && pathSlug === "south-north") return chunk.id === "study-path" || chunk.id === "wings";
  return false;
}

function serviceName(chunk: KnowledgeChunk) {
  return chunk.title.split("·").pop()?.trim().toLowerCase() || "";
}

export function retrieveChunks(question: string, chunks: KnowledgeChunk[], limit = 2, pagePath?: string) {
  const terms = tokens(question);
  const asked = question.toLowerCase();
  const path = String(pagePath || "").toLowerCase();
  const pathSlug = path.split("/").filter(Boolean).pop() || "";
  const rest = chunks.filter((chunk) => chunk.id !== "catalog");

  const scored = rest.map((chunk) => {
    const hay = `${chunk.title} ${chunk.text}`.toLowerCase();
    const name = serviceName(chunk);
    let score = 0;
    for (const term of terms) {
      if (hay.includes(term)) score += term.length > 5 ? 2 : 1;
      if (chunk.title.toLowerCase().includes(term)) score += 6;
    }
    if (name.length > 4 && asked.includes(name)) score += 22;
    const nameTerms = tokens(name);
    const overlap = nameTerms.filter((term) => terms.includes(term));
    if (overlap.length >= 2) score += 18;
    if (chunk.id.startsWith("page-") && !matchesPage(chunk, path, pathSlug) && !/(about the|who are|what is mat77)/.test(asked)) {
      score -= 18;
    }
    if (matchesPage(chunk, path, pathSlug)) score += 32;
    if (path.endsWith("/south-north") && pathSlug === "south-north" && chunk.id.startsWith("south-")) score += 4;
    if (path.endsWith("/north-south") && pathSlug === "north-south" && chunk.id.startsWith("north-")) score += 4;
    if (/(office|phone|email|contact|call|uganda|rwanda|burundi|netherlands)/.test(asked) && (chunk.id === "contact" || chunk.id === "offices")) {
      score += 12;
    }
    if (/(partner|sanlam|bizicom|enoveta)/.test(asked) && chunk.id === "partners") score += 12;
    return { chunk, score };
  });
  scored.sort((a, b) => b.score - a.score);

  const matched = scored.filter((item) => item.score > 0).slice(0, limit).map((item) => item.chunk);
  const extras = matched.length ? matched : scored.slice(0, limit).map((item) => item.chunk);

  const coreIds = ["who", "contact"];
  if (/(visa|university|study|student|application|abroad|accommodation|travel|parent)/.test(asked)) coreIds.push("study-path");
  else if (/(company|organisation|organization|consult|project|board|climate|finance|digital)/.test(asked)) coreIds.push("org-path");
  else coreIds.push("wings");
  if (/(promise|guarantee|visa|fee|price|cost)/.test(asked)) coreIds.push("promises");
  const core = chunks.filter((chunk) => coreIds.includes(chunk.id));

  const picked: KnowledgeChunk[] = [];
  const seen = new Set<string>();
  for (const chunk of [...extras, ...core]) {
    if (seen.has(chunk.id)) continue;
    picked.push(chunk);
    seen.add(chunk.id);
  }
  return picked;
}

export function formatKnowledge(chunks: KnowledgeChunk[], budget = 9_000) {
  const blocks: string[] = [];
  let used = 0;
  let index = 0;
  for (const chunk of chunks) {
    const max = index === 0 ? 3800 : 900;
    const text = chunk.text.length > max ? `${chunk.text.slice(0, max).trim()}…` : chunk.text;
    const block = `### ${chunk.title}\n${text}`;
    if (used + block.length > budget) break;
    blocks.push(block);
    used += block.length + 2;
    index += 1;
  }
  return blocks.join("\n\n");
}

export function answerFromKnowledge(question: string, knowledge: string) {
  const sections = knowledge
    .split("###")
    .map((part) => part.trim())
    .filter(Boolean);

  const preferred =
    sections.find((section) => /^Wing /.test(section.split("\n")[0] || "")) || sections[0] || "";
  const lines = preferred.split("\n");
  const title = lines[0]?.trim().replace(/^Wing (North South|South North) · /, "") || "";
  const text = lines.slice(1).join(" ").replace(/\s+/g, " ").trim();
  const seen = new Set<string>();
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter((item) => {
      if (item.length <= 40 || /^Highlights:/i.test(item)) return false;
      const key = item.slice(0, 72).toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 6);

  if (!sentences.length) {
    return "I can help with anything on the MAT77 website: the two wings, each service, offices, and how to start. Ask about a service or a step, or write through the Contact page.";
  }

  const lead = title && !/website page/i.test(title) ? `${title} is on the MAT77 website. ` : "";
  return `${lead}${sentences.join(" ")}\n\nIf you want a person from the team to take this, use the Contact page or hello@mat77.com.`;
}
