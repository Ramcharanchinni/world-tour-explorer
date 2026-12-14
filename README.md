# World Tour Explorer

Discover beautiful places (nature, waterfalls, historic sites), see affordable places to stay and how to get there, draft a step-by-step trip plan, and ask a travel chatbot. One codebase runs on the web, iOS and Android.

- `app/` — Expo (React Native + React Native Web) client
- `server/` — Node/Express API: destination data, guardrails, trip planner, chatbot (Claude)

## Run it

You need Node 20 or newer.

Shortcuts from the project root: `npm run setup` (install both parts), `npm run server`, `npm run web`, `npm run build` (web build served by the API), `npm test`, `npm run typecheck`. The steps below do the same by hand.

```bash
# 1. API (terminal 1)
cd server
npm install
cp .env.example .env
npm run dev                 # http://localhost:8890

# 2. App (terminal 2)
cd app
npm install
npm run web                 # browser, http://localhost:8081
npm run ios                 # iOS simulator (needs Xcode)
npm run android             # Android emulator (needs Android Studio)
```

To try it on a real phone, install Expo Go, run `npx expo start` in `app/`, scan the QR code, and point the app at your computer's network address:

```bash
EXPO_PUBLIC_API_URL=http://<your-computer-ip>:8890 npx expo start
```

### Turning on the AI features

The chatbot and the AI trip planner call the Claude API from the server. Either:

```bash
ant auth login              # browser sign-in with a Claude Console account
# or put ANTHROPIC_API_KEY=... in server/.env
```

Without credentials the app still works: Explore is unaffected, the planner falls back to a basic plan built from the reviewed destination notes, and the chat tab says the assistant is not set up.

If Claude Code warns that its own `/login` is expiring, run `/login` before continuing — otherwise it can switch to the `ant` sign-in and bill that Console organisation.

### Single-server web build

```bash
cd app && npm run build:web     # writes app/dist
cd ../server && npm start       # serves the API and the web app on :8890
```

## How the safeguards work

**Accurate information**

- Destination facts live in one reviewed file, `server/src/destinations.ts`, with a `DATA_REVIEWED` date shown in the app. Update the date when a person re-checks the records.
- Every price is a range labelled as an estimate.
- The chatbot uses web search for anything that changes (prices, schedules, entry rules) and the app lists the pages it cited under "Sources to check".
- The AI planner is grounded in the reviewed record, is told not to invent fares or timetables, and must list what it is unsure about under "Needs verification".

**Guardrails** (`server/src/guardrails.ts`, `server/src/index.ts`, `server/src/assistant.ts`)

- The API key stays on the server; the app never sees it.
- Rate limit of 30 AI requests per 10 minutes per address; request bodies capped at 64 KB; messages capped at 2,000 characters; chat history trimmed.
- Payment card numbers are stripped from messages before they leave the server, and the user is told.
- The trip origin must look like a place name, so it cannot carry instructions into the prompt.
- The assistant is limited to travel topics, cannot book or pay for anything (it has no such tools), treats web pages as reference material rather than instructions, and defers to official sources for visas, health and safety.
- Browser access is limited to the origins in `ALLOWED_ORIGINS`; security headers are set with Helmet.

**Human checks before deciding** (`server/src/plan.ts`, `app/src/trips.ts`)

- Every plan is saved as a draft with seven checks the traveller has to tick personally (entry rules, travel advisory, live prices, tickets and permits, health and insurance, stay reviews, flagged items). A trip with children adds an eighth: each child's documents and age limits on activities.
- The checks are defined in server code, not written by the AI, so no plan can omit them.
- "Mark as decided" stays disabled until all are ticked; unticking any check returns the trip to draft.
- The app never books or pays. Trips are stored only on the device.

## Checks

```bash
cd server && npm test && npm run typecheck
cd app && npm run typecheck
```

## Known limits

- 18 curated destinations; add more in `server/src/destinations.ts`.
- The Trip finder page (`server/src/finder.ts`, web address `/#/finder`) researches any destination with web search and needs Claude credentials. Its fares are indicative figures from web pages, not live quotes; the server computes "best fare" and "fastest" from the returned numbers. Each destination costs two model calls.
- The Work visas page (`server/src/workVisas.ts`, web address `/#/work-visas`) covers Canada, New Zealand, Finland, Poland, Germany, Australia, the UAE (Dubai and Abu Dhabi), Singapore, Ireland, the Netherlands, Sweden, Japan, South Korea, Switzerland, Denmark, Austria, Norway, Belgium and Luxembourg from official pages read on its `WORK_VISAS_CHECKED_ON` date. Finland's immigration site blocks automated reading, so its fees and salary limits are listed as not confirmed. Japan's immigration and foreign ministry sites and Korea's visa portal also could not be read, so those two guides rely on JETRO, labour ministry and Korean embassy pages. Denmark's immigration site timed out, so its guide is an outline from search excerpts with every figure listed as not confirmed. Re-check the sources before relying on any figure.
- No accounts or cloud sync, and no live flight or hotel prices — connecting a booking-data provider is the natural next step.
- Each plan opens with "Learn about the place": background, facts and visitor etiquette from `learnNotes` in `server/src/tripExtras.ts` (general knowledge, needs review), plus the opening paragraph of the Wikipedia article fetched live in the app.
- Each plan has sections for immigration and documents to carry, local transport, attractions, travelling with children and a timed day-by-day schedule. Without AI credentials these come from `server/src/tripExtras.ts` and a standard document list: the entry text is a general picture of how each country's entry system works, not checked against any passport, and the schedule uses morning, afternoon and evening slots. With credentials and a passport country entered, the server looks up entry rules by web search and shows the pages it read. The notes in `tripExtras.ts` were written from general knowledge and need a person's review, like the destination records.
- The Work visas page also has "IT jobs", "Apply online" and "Quick visas" tabs (`server/src/itJobs.ts`). The IT picks are Australia, Austria, Belgium, Canada, Denmark, Germany, Ireland, Japan, Luxembourg, the Netherlands, Norway, Singapore, South Korea, Sweden, Switzerland, the UAE, the United Kingdom and the United States; they are our pick, not an official ranking. Facts were read from official pages on `IT_JOBS_CHECKED_ON`; several German government pages block automated reading, so Germany relies on Federal Employment Agency pages and official PDFs, and its fast-track figures come from a January 2024 leaflet. The US $100,000 H-1B payment is in dispute in court. Re-check before relying on any figure.
- The Work visas page's "Job search" tab (`server/src/jobSearch.ts`) lists official ways to visit a country to look for a job without an offer: the UAE, South Korea, the United Kingdom, the Netherlands, Germany, Japan, Sweden and Austria, with Portugal shown as currently closed. The order (lightest process first) is our judgement. Japan and South Korea rest on a small number of official pages because their immigration sites could not be read.
- The rate limiter is in-memory and per-process; use a shared store before running more than one server instance.
- Photos load from Wikipedia at run time.

## License

MIT. See `LICENSE`. The file `app/LICENSE` is the MIT notice that came with the Expo starter template and is kept for that reason.
