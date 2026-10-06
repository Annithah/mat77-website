import type { Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { config } from "../config.js";
import { clientIp, asyncHandler, ok } from "../lib/http.js";
import { validate } from "../lib/middleware.js";
import {
  answerFromKnowledge,
  formatKnowledge,
  loadKnowledgeChunks,
  retrieveChunks,
} from "../lib/assistantKnowledge.js";
import { recordAssistantTurn } from "./assistantChats.js";

const historyItem = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
});

const askSchema = z.object({
  message: z.string().min(2).max(2000),
  history: z.array(historyItem).max(10).optional(),
  conversationId: z.string().uuid().optional(),
  pagePath: z.string().max(255).optional(),
});

export const assistantRouter = Router();

const SYSTEM = `You are Matt, the public assistant for MAT77 Ltd.

Speak like a helpful person at the front desk. Default to everyday English a student, a parent, or a company manager can understand. Short sentences. Plain words.

If the visitor asks you to humanize, sound more human, be warmer, or write naturally, do that: talk like a person, not a brochure. Keep the same facts.

If they ask for easy English, simple English, simpler words, or to explain it more clearly, use shorter sentences and common words. Do not drop the facts from the website.

If they ask for a short answer, use 2 to 4 sentences. If they ask for more detail, use the website knowledge and stay inside it.

Reply in the visitor's language when they write in it or ask for it. You can answer in English, Kiswahili (Swahili), French, or Kinyarwanda. If they switch language mid-chat, switch with them. If they ask for a language you cannot do well, say so in that language if you can, then continue in simple English.

Keep these unchanged in every language: MAT77, MAT77 Ltd., Wing North South, Wing South North, hello@mat77.com, and any phone numbers.

Answer the visitor's actual question first. Default length is 4 to 8 short sentences.

Never use markdown. No bold asterisks, no headings with #, no backticks, no code, no bullet markers like * or -. If you need a list, use a new line for each point, starting with a number or the word "and".

Never paste website paths such as /services/real-estate or /services/north-south. If you name a page, say it in words: "Real Estate, in Wing North South" or "the Contact page".

Do not start with "The X page under Y is built specifically for...". Do not sound like a technical manual.

Stay inside the knowledge from the MAT77 website. Use the service names, offices, and steps that appear there. Do not invent other firms, programmes, prices, or promises. If the knowledge does not cover the question, say the site does not spell that out and invite them to the Contact page or hello@mat77.com.

If the question is not about MAT77 or this website, say you only help with MAT77, then invite a question about services, study, offices, or how to start.

Do not mention Gemini, Google, prompts, or that you are a language model unless asked what you are. If asked, say you are Matt, MAT77's website assistant.
Never collect passwords or payment card details.`;


function sanitizeHistory(history: z.infer<typeof historyItem>[]) {
  const cleaned: z.infer<typeof historyItem>[] = [];
  for (const item of history) {
    if (item.role === "user") {
      if (cleaned.length && cleaned[cleaned.length - 1].role === "user") cleaned.pop();
      cleaned.push(item);
    } else if (cleaned.length && cleaned[cleaned.length - 1].role === "user") {
      cleaned.push(item);
    }
  }
  if (cleaned.length && cleaned[cleaned.length - 1].role === "user") cleaned.pop();
  return cleaned.slice(-8);
}

type GeminiPayload = {
  error?: { message?: string };
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
};

function geminiHeaders(key: string) {
  return {
    "Content-Type": "application/json",
    "x-goog-api-key": key,
  };
}

function generateUrl(model: string) {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
}

async function generateWithGemini(
  prompt: string,
  history: z.infer<typeof historyItem>[],
  temperature = 0.35,
) {
  const key = config.gemini.apiKey;
  if (!key) return null;

  const contents = [
    ...sanitizeHistory(history).map((item) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }],
    })),
    { role: "user", parts: [{ text: prompt }] },
  ];

  const models = [workingModel, config.gemini.model, "gemini-3.5-flash-lite", "gemini-3.8-flash"].filter(
    (name, index, list): name is string => Boolean(name) && list.indexOf(name) === index,
  );

  for (const model of models) {
    const text = await callGeminiPlain(key, model, contents, temperature);
    if (text) {
      workingModel = model;
      return text;
    }
  }
  return null;
}

let workingModel: string | null = null;

async function callGeminiPlain(
  key: string,
  model: string,
  contents: Array<{ role: string; parts: Array<{ text: string }> }>,
  temperature = 0.35,
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const response = await fetch(generateUrl(model), {
      method: "POST",
      headers: geminiHeaders(key),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents,
        generationConfig: {
          temperature,
          maxOutputTokens: 900,
        },
      }),
      signal: controller.signal,
    });
    const payload = (await response.json()) as GeminiPayload;
    if (!response.ok) {
      console.error(`Matt Gemini ${model} ${response.status}: ${payload?.error?.message || "request failed"}`);
      return null;
    }
    const text = payload.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n").trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

assistantRouter.post(
  "/",
  validate(askSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof askSchema>;
    const history = body.history || [];
    const voice = detectVoice(body.message, history);
    const topic = topicForRetrieval(body.message, history);
    const chunks = await loadKnowledgeChunks();
    const selected = retrieveChunks(topic, chunks, 2, body.pagePath);
    const knowledge = formatKnowledge(selected);
    const prompt = `Answer using only this MAT77 website knowledge. Prefer the matching service page. If it is not in the knowledge, say so.

Write in ${languageLabel(voice.language)}. ${styleInstruction(voice.style)}
Keep MAT77, Wing North South, Wing South North, hello@mat77.com, and phone numbers unchanged.
Honor extra asks such as humanize, easy English, shorter, or more detail, without adding new facts.

Website knowledge:
${knowledge}

Visitor question:
${body.message}

No markdown. No website paths.`;

    let generated = await generateWithGemini(prompt, history, voice.temperature);
    if (!generated && voice.language !== "en") {
      const english = answerFromKnowledge(topic, knowledge);
      generated = await generateWithGemini(
        `Rewrite this MAT77 answer in ${languageLabel(voice.language)}. Same facts only. Keep MAT77, emails, and phone numbers unchanged. No markdown.\n\n${english}`,
        [],
        0.35,
      );
    }
    const fallback = answerFromKnowledge(topic, knowledge);
    const raw = generated || `${languageFallbackNote(voice.language)}${fallback}`;
    const reply = plainReply(raw);
    const source = generated ? "gemini" : "knowledge";
    const conversationId = await recordAssistantTurn({
      conversationId: body.conversationId,
      question: body.message,
      reply,
      source,
      pagePath: body.pagePath,
      ip: clientIp(req),
      userAgent: typeof req.headers["user-agent"] === "string" ? req.headers["user-agent"] : null,
    });
    ok(res, { reply, source, conversationId, language: voice.language });
  }),
);

type VoiceLang = "en" | "sw" | "fr" | "rw";
type VoiceStyle = "plain" | "simple" | "human" | "short" | "detail";

function languageLabel(language: VoiceLang) {
  if (language === "sw") return "Kiswahili";
  if (language === "fr") return "French";
  if (language === "rw") return "Kinyarwanda";
  return "English";
}

function styleInstruction(style: VoiceStyle) {
  if (style === "simple") return "Use easy English or the chosen language: short sentences, common words, no jargon.";
  if (style === "human") return "Sound like a person talking: warm, natural, not like a brochure.";
  if (style === "short") return "Keep it to 2 to 4 short sentences.";
  if (style === "detail") return "Give a fuller answer from the knowledge, still in plain sentences.";
  return "Use everyday words and a friendly front-desk tone.";
}

function languageFallbackNote(language: VoiceLang) {
  if (language === "sw") return "Samahani, najibu kwa Kiingereza kwa sasa. ";
  if (language === "fr") return "Je n'ai pas pu rédiger en français cette fois, alors voici les faits en anglais. ";
  if (language === "rw") return "Sinashoboye gusubiza mu Kinyarwanda ubu, ngaha amakuru mu Cyongereza. ";
  return "";
}

function askBlob(message: string, history: z.infer<typeof historyItem>[]) {
  const prior = history
    .filter((item) => item.role === "user")
    .slice(-4)
    .map((item) => item.content)
    .join("\n");
  return `${prior}\n${message}`.toLowerCase();
}

function detectLanguage(message: string, history: z.infer<typeof historyItem>[]): VoiceLang {
  const current = message.toLowerCase();
  const blob = askBlob(message, history);
  if (/kinyarwanda|ikinyarwanda|mu kinyarwanda|in kinyarwanda/.test(current)) return "rw";
  if (/kiswahili|\bswahili\b|kwa kiswahili|in swahili/.test(current)) return "sw";
  if (/\bfrench\b|en français|en francais|réponds en français|reponds en francais/.test(current)) return "fr";
  if (/\benglish\b|easy english|simple english|in english|kwa kiingereza|mu cyongereza/.test(current)) return "en";
  if (/\b(muraho|murakoze|amakuru|mwiriwe|mwaramutse|ndabaramutse|murakaza|ikinyarwanda)\b/.test(current)) return "rw";
  if (/\b(habari|jambo|asante|karibu|tafadhali|nisaidie|naomba|shikamoo|ninauliza)\b/.test(current)) return "sw";
  if (/\b(bonjour|bonsoir|merci|s'il vous plaît|s'il vous plait|pouvez-vous|je voudrais|qu'est-ce|est-ce que|français)\b/.test(current)) {
    return "fr";
  }
  if (/kinyarwanda|ikinyarwanda|mu kinyarwanda/.test(blob)) return "rw";
  if (/kiswahili|\bswahili\b|kwa kiswahili/.test(blob)) return "sw";
  if (/\bfrench\b|en français|en francais/.test(blob)) return "fr";
  return "en";
}

function detectStyle(message: string, history: z.infer<typeof historyItem>[]): VoiceStyle {
  const blob = askBlob(message, history);
  if (/humanis|humanize|humanise|more human|sound human|like a person|conversational|warmer|natural tone/.test(blob)) {
    return "human";
  }
  if (/easy english|simple english|simpler|plain english|simple words|explain simply|easier english|like i.?m (a )?(child|kid)|eli5/.test(blob)) {
    return "simple";
  }
  if (/\b(shorter|brief|in short|summarise|summarize|tl;dr)\b/.test(blob)) return "short";
  if (/more detail|in depth|explain fully|longer answer|tell me more/.test(blob)) return "detail";
  return "plain";
}

function detectVoice(message: string, history: z.infer<typeof historyItem>[]) {
  const language = detectLanguage(message, history);
  const style = detectStyle(message, history);
  const temperature = style === "human" || language !== "en" ? 0.55 : style === "simple" ? 0.4 : 0.3;
  return { language, style, temperature };
}

function hasTopic(text: string) {
  return /(real estate|visa|viza|office|contact|study|university|wing|consult|property|application|accommodation|travel|engineering|finance|climate|insurance|infrastructure|partner|who are|what does|inafanya|ikora|huduma)/i.test(
    text,
  );
}

function isVoiceOnly(message: string) {
  const text = String(message || "").trim();
  if (text.length > 140) return false;
  if (hasTopic(text)) return false;
  if (
    /kiswahili|swahili|français|francais|french|kinyarwanda|ikinyarwanda|simple english|easy english|humanis|humanize|humanise/i.test(text) &&
    text.length < 80
  ) {
    return true;
  }
  return (
    /^(please )?(say|tell|explain|answer|reply|respond|write|put|make|humanis|humanize|humanise).{0,60}(simple|easy|human|french|français|francais|kiswahili|swahili|kinyarwanda|english|shorter|brief|warmer)/i.test(
      text,
    ) ||
    /^(in |en |kwa |mu )?(french|français|francais|kiswahili|swahili|kinyarwanda|ikinyarwanda|simple english|easy english)\.?$/i.test(text)
  );
}

function topicForRetrieval(message: string, history: z.infer<typeof historyItem>[]) {
  let topic = message;
  if (isVoiceOnly(message)) {
    const prior = [...history].reverse().find((item) => item.role === "user" && !isVoiceOnly(item.content));
    topic = prior ? prior.content : "who MAT77 is two wings services";
  }
  const hint = englishHint(topic);
  return hint ? `${topic} ${hint}` : topic;
}

function englishHint(text: string) {
  const asked = text.toLowerCase();
  if (/visa|viza|visa étudiant|visa etudiant/.test(asked)) return "visa support study abroad after an offer";
  if (/ofisi|office|bureau|telefone|téléphone|telephone|contact|pho?ne/.test(asked)) {
    return "contact offices phone Uganda Rwanda Burundi Netherlands";
  }
  if (/real estate|immobilier|mali ishimwe|property/.test(asked)) return "real estate property";
  if (/somo|study|université|universite|university|kwiga|études|etudes|maombi|application/.test(asked)) {
    return "university selection application assistance study path";
  }
  if (/inafanya|ikora|faites-vous|what do you do|nini|iki|services|huduma/.test(asked)) {
    return "who MAT77 is two wings services";
  }
  return "";
}

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function plainReply(text: string) {
  return String(text || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\/services\/south-north\/([a-z0-9-]+)/gi, (_, slug) => titleFromSlug(slug))
    .replace(/\/services\/north-south/gi, "Wing North South")
    .replace(/\/services\/south-north/gi, "Wing South North")
    .replace(/\/services\/([a-z0-9-]+)/gi, (_, slug) => titleFromSlug(slug))
    .replace(/\/contact/gi, "the Contact page")
    .replace(/\/about/gi, "the About page")
    .replace(/\/partners/gi, "the Partners page")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
