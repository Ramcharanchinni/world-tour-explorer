import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { z } from "zod";
import {
  Anthropic,
  CHILD_AGE_BANDS,
  draftPlan,
  getClient,
  researchEntry,
  runChat,
  type PlanRequest,
  type ResearchNotes,
} from "./assistant.ts";
import { DATA_REVIEWED, destinations, findDestination } from "./destinations.ts";
import { LIMITS, cleanText, isPlaceName, redactSensitive, trimHistory, type ChatTurn } from "./guardrails.ts";
import { findTrip } from "./finder.ts";
import { BASE_DOCUMENTS, CHILD_DOCUMENTS, assemblePlan, templateDraft } from "./plan.ts";
import { learnNotes, tripExtras } from "./tripExtras.ts";
import { IT_JOBS_CHECKED_ON, itJobCountries } from "./itJobs.ts";
import { jobSearchVisits } from "./jobSearch.ts";
import { WORK_VISAS_CHECKED_ON, workVisaGuides } from "./workVisas.ts";

const app = express();
const port = Number(process.env.PORT ?? 8890);
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "http://localhost:8081,http://localhost:19006")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        // The bundled web app loads destination photos from Wikipedia.
        "img-src": ["'self'", "data:", "https://*.wikimedia.org"],
        "connect-src": ["'self'", "https://en.wikipedia.org"],
        "script-src": ["'self'", "'unsafe-inline'"],
      },
    },
  }),
);
// Native apps send no Origin header; browsers must come from an allowed origin.
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "64kb" }));

const aiLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a few minutes and try again." },
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/destinations", (_req, res) => {
  res.json({
    reviewed: DATA_REVIEWED,
    // The general entry picture travels with each place so the app can show it before any plan is made.
    destinations: destinations.map((d) => ({ ...d, entry: tripExtras[d.id]?.entry })),
    documents: { everyone: BASE_DOCUMENTS, children: CHILD_DOCUMENTS },
  });
});

app.get("/api/work-visas", (_req, res) => {
  res.json({ checkedOn: WORK_VISAS_CHECKED_ON, guides: workVisaGuides, itCheckedOn: IT_JOBS_CHECKED_ON, itCountries: itJobCountries, jobSearchVisits });
});

const ChatBody = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(20000) }))
    .min(1)
    .max(60),
});

app.post("/api/chat", aiLimiter, async (req, res) => {
  const parsed = ChatBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid chat request." });
    return;
  }
  const last = parsed.data.messages[parsed.data.messages.length - 1];
  if (last.role !== "user") {
    res.status(400).json({ error: "The last message must be from the user." });
    return;
  }
  if (cleanText(last.content).length > LIMITS.messageChars) {
    res.status(400).json({ error: `Please keep messages under ${LIMITS.messageChars} characters.` });
    return;
  }

  const notices: string[] = [];
  const turns: ChatTurn[] = [];
  for (const message of parsed.data.messages) {
    const cleaned = cleanText(message.content);
    if (!cleaned) continue;
    if (message.role === "user") {
      const redacted = redactSensitive(cleaned);
      turns.push({ role: "user", content: redacted.text });
      if (message === last) notices.push(...redacted.notices);
    } else {
      turns.push({ role: "assistant", content: cleaned });
    }
  }
  const history = trimHistory(turns);
  if (history.length === 0 || history[history.length - 1].role !== "user") {
    res.status(400).json({ error: "Please type a question." });
    return;
  }

  const client = getClient();
  if (!client) {
    res.status(503).json({ error: "The travel assistant is not set up on this server yet. See the README to add credentials." });
    return;
  }

  try {
    const result = await runChat(client, history, new Date().toISOString().slice(0, 10));
    res.json({ ...result, notices });
  } catch (error) {
    sendAiError(res, error);
  }
});

const PlanBody = z.object({
  destinationId: z.string().max(60),
  origin: z.string().max(LIMITS.originChars),
  days: z.number().int().min(1).max(30),
  travelers: z.number().int().min(1).max(12),
  children: z.number().int().min(0).max(11).default(0),
  childAges: z.array(z.enum(CHILD_AGE_BANDS)).max(CHILD_AGE_BANDS.length).default([]),
  passport: z.string().max(LIMITS.originChars).optional(),
  style: z.enum(["budget", "mid"]),
  month: z
    .enum(["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"])
    .optional(),
});

app.post("/api/plan", aiLimiter, async (req, res) => {
  const parsed = PlanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid plan request." });
    return;
  }
  const destination = findDestination(parsed.data.destinationId);
  if (!destination) {
    res.status(404).json({ error: "Unknown destination." });
    return;
  }
  const origin = cleanText(parsed.data.origin);
  if (!isPlaceName(origin)) {
    res.status(400).json({ error: "Enter the city you are starting from, using letters only (for example: Hyderabad, India)." });
    return;
  }
  if (parsed.data.children >= parsed.data.travelers) {
    res.status(400).json({ error: "At least one adult has to travel with the children." });
    return;
  }
  const passport = cleanText(parsed.data.passport ?? "");
  if (passport && !isPlaceName(passport)) {
    res.status(400).json({ error: "Enter the passport country using letters only (for example: India)." });
    return;
  }
  const children = parsed.data.children;
  const request: PlanRequest = {
    origin,
    days: parsed.data.days,
    travelers: parsed.data.travelers,
    children,
    childAges: children > 0 ? [...new Set(parsed.data.childAges)] : [],
    passport: passport || undefined,
    style: parsed.data.style,
    month: parsed.data.month,
  };
  const base = tripExtras[destination.id];
  const extras = base ? { ...base, learn: learnNotes[destination.id] } : undefined;

  const client = getClient();
  if (client) {
    try {
      // Entry rules are looked up on the web only when we know the passport;
      // if that lookup fails the plan still goes ahead without it.
      let entry: ResearchNotes | null = null;
      if (request.passport) {
        try {
          entry = await researchEntry(
            client,
            { country: destination.country, passport: request.passport, children },
            new Date().toISOString().slice(0, 10),
          );
        } catch (error) {
          console.error("Entry research failed, continuing without it:", describeError(error));
        }
      }
      const draft = await draftPlan(client, destination, extras, request, entry?.notes ?? null);
      if (draft) {
        res.json(assemblePlan(destination, request, draft, "ai", entry?.sources ?? []));
        return;
      }
    } catch (error) {
      console.error("AI plan failed, falling back to template:", describeError(error));
    }
  }
  res.json(assemblePlan(destination, request, templateDraft(destination, request), "template"));
});

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;

const FinderBody = z.object({
  origin: z.string().max(LIMITS.originChars),
  destination: z.string().max(LIMITS.originChars),
  travelers: z.number().int().min(1).max(12),
  month: z.enum(MONTHS).optional(),
});

app.post("/api/finder", aiLimiter, async (req, res) => {
  const parsed = FinderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request." });
    return;
  }
  const origin = cleanText(parsed.data.origin);
  const destination = cleanText(parsed.data.destination);
  if (!isPlaceName(origin) || !isPlaceName(destination)) {
    res.status(400).json({ error: "Enter place names using letters only (for example: Hyderabad, India)." });
    return;
  }
  const client = getClient();
  if (!client) {
    res.status(503).json({ error: "The trip finder is not set up on this server yet. See the README to add credentials." });
    return;
  }
  try {
    const outcome = await findTrip(
      client,
      { origin, destination, travelers: parsed.data.travelers, month: parsed.data.month },
      new Date().toISOString().slice(0, 10),
    );
    if (outcome.kind === "ok") {
      res.json(outcome.result);
    } else if (outcome.kind === "unknown-place") {
      res.status(404).json({ error: `We could not find “${destination}” as a place to visit. Check the spelling or add the country.` });
    } else {
      res.status(422).json({ error: "We could not research that trip. Try a different destination." });
    }
  } catch (error) {
    sendAiError(res, error);
  }
});

function describeError(error: unknown): string {
  if (error instanceof Anthropic.APIError) return `${error.status ?? "?"} ${error.message}`;
  return error instanceof Error ? error.message : String(error);
}

function sendAiError(res: Response, error: unknown): void {
  console.error("Assistant error:", describeError(error));
  if (error instanceof Anthropic.AnthropicError && !(error instanceof Anthropic.APIError)) {
    // Raised before any request is sent, e.g. when no credentials can be found.
    res.status(503).json({ error: "The travel assistant is not set up on this server yet. See the README to add credentials." });
  } else if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
    res.status(503).json({ error: "The travel assistant's credentials are not valid. Ask the app owner to check the server setup." });
  } else if (error instanceof Anthropic.RateLimitError) {
    res.status(429).json({ error: "The assistant is busy right now. Please try again in a minute." });
  } else if (error instanceof Anthropic.APIConnectionError) {
    res.status(502).json({ error: "Could not reach the assistant. Check the server's internet connection." });
  } else {
    res.status(502).json({ error: "The assistant could not answer just now. Please try again." });
  }
}

// Serve the exported web app when it has been built (app/dist).
const webDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../app/dist");
if (fs.existsSync(path.join(webDir, "index.html"))) {
  app.use(express.static(webDir));
}

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = (error as { status?: number })?.status;
  if (status === 400 || status === 413) {
    res.status(status).json({ error: "Invalid request." });
    return;
  }
  console.error(error);
  res.status(500).json({ error: "Something went wrong." });
});

app.listen(port, () => {
  console.log(`World Tour Explorer API on http://localhost:${port}`);
});
