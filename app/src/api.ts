import { Platform } from "react-native";

export type Category = "nature" | "waterfall" | "historic";

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  categories: Category[];
  wikiTitle: string;
  summary: string;
  highlights: string[];
  bestMonths: string;
  reach: { gateway: string; steps: string[] };
  stay: {
    base: string;
    budgetPerNightUSD: [number, number];
    midPerNightUSD: [number, number];
    tip: string;
  };
  dailyBudgetUSD: [number, number];
  cautions: string[];
  officialSite?: { label: string; url: string };
  /** How entry to the country generally works. Not checked against any passport. */
  entry?: string;
}

export interface TravelDocuments {
  everyone: string[];
  children: string[];
}

export const CHILD_AGE_BANDS = ["under 2", "2-5", "6-11", "12-17"] as const;
export type ChildAgeBand = (typeof CHILD_AGE_BANDS)[number];

export interface PlanRequest {
  origin: string;
  days: number;
  /** Everyone travelling, children included. */
  travelers: number;
  children?: number;
  childAges?: ChildAgeBand[];
  passport?: string;
  style: "budget" | "mid";
  month?: string;
}

export interface HumanCheck {
  id: string;
  label: string;
  hint: string;
}

export interface TripPlan {
  destinationId: string;
  destinationName: string;
  request: PlanRequest;
  source: "ai" | "template";
  generatedAt: string;
  overview: string;
  route: { step: string; mode: string; detail: string; estimate: string }[];
  options: { name: string; tradeoff: string; recommended: boolean }[];
  // Sections added later are optional so trips saved by an older version still open.
  wikiTitle?: string;
  learn?: { background: string; facts: string[]; etiquette: string[] };
  entry?: { summary: string; documents: string[]; childDocuments: string[] };
  entrySources?: { title: string; url: string }[];
  transport?: { mode: string; bestFor: string; estimate: string; note: string }[];
  attractions?: { name: string; why: string; timeNeeded: string; cost: string; kidsNote: string }[];
  kids?: { suitability: string; activities: string[]; tips: string[] };
  itinerary: {
    day: number;
    title: string;
    activities?: string[];
    schedule?: { time: string; activity: string; transport: string }[];
  }[];
  stay: { area: string; type: string; pricePerNightUSD: string; why: string }[];
  budget: { item: string; estimateUSD: string }[];
  needsVerification: string[];
  cautions: string[];
  officialSite?: { label: string; url: string };
  checks: HumanCheck[];
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: { title: string; url: string }[];
  notices?: string[];
  /** Local-only error bubbles are shown but never sent back to the server. */
  error?: boolean;
}

function resolveBaseUrl(): string {
  const configured = process.env.EXPO_PUBLIC_API_URL;
  if (configured) return configured.replace(/\/$/, "");
  if (Platform.OS === "web") {
    // Expo's dev server runs on 8081; a production build is served by the API itself.
    const isExpoDev = typeof window !== "undefined" && window.location.port === "8081";
    return isExpoDev ? "http://localhost:8890" : "";
  }
  // The Android emulator reaches the host machine at 10.0.2.2.
  return Platform.OS === "android" ? "http://10.0.2.2:8890" : "http://localhost:8890";
}

const BASE_URL = resolveBaseUrl();

async function request<T>(path: string, init?: RequestInit, timeoutMs = 20000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
      signal: controller.signal,
    });
  } catch {
    throw new Error("Could not reach the server. Check that it is running and that you are online.");
  } finally {
    clearTimeout(timer);
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error((body && typeof body.error === "string" && body.error) || `Request failed (${response.status}).`);
  }
  return body as T;
}

export interface WorkRoute {
  name: string;
  jobOffer: "required" | "not-required" | "depends";
  whoFor: string;
  points: string[];
  cost?: string;
  processing?: string;
  sourceUrl: string;
}

export interface WorkVisaGuide {
  id: string;
  country: string;
  authority: string;
  jobSeekerAnswer: string;
  routes: WorkRoute[];
  steps: string[];
  warnings: string[];
  notConfirmed: string[];
  sources: { label: string; url: string }[];
}

/** One of the five countries picked for IT job seekers. */
export interface ItJobCountry {
  id: string;
  country: string;
  authority: string;
  itPick?: boolean;
  whyHere: string;
  mainRoute: { name: string; jobOffer: WorkRoute["jobOffer"]; points: string[]; cost?: string; sourceUrl: string };
  /** A way in without a job offer, when the country has one. */
  noOfferRoute?: { name: string; points: string[]; sourceUrl: string };
  online: { points: string[]; portalLabel: string; portalUrl: string };
  quick?: { name: string; time: string; points: string[]; sourceUrl: string };
  notConfirmed: string[];
  sources: { label: string; url: string }[];
}

/** An official way to visit a country to look for a job without an offer. */
export interface JobSearchVisit {
  id: string;
  country: string;
  name: string;
  stay: string;
  canWork: string;
  whoQualifies: string[];
  process: string[];
  cost?: string;
  decision?: string;
  sourceUrl: string;
  notConfirmed: string[];
  unavailable?: string;
}

export function fetchWorkVisas() {
  return request<{
    checkedOn: string;
    guides: WorkVisaGuide[];
    itCountries?: ItJobCountry[];
    itCheckedOn?: string;
    jobSearchVisits?: JobSearchVisit[];
  }>("/api/work-visas");
}

export type LegMode = "flight" | "train" | "bus" | "car" | "ferry" | "wait";
interface Money {
  lowUSD: number;
  highUSD: number;
}

export interface FinderRoute {
  name: string;
  why: string;
  perPerson: Money;
  legs: { from: string; to: string; mode: LegMode; hours: number; note: string }[];
  totalHours: number;
  bestFare: boolean;
  fastest: boolean;
}

export interface FinderResult {
  destination: string;
  summary: string;
  routes: FinderRoute[];
  airfares: { route: string; trip: "one-way" | "round-trip"; perPerson: Money; airlines: string[]; cheapestWhen: string; basis: string }[];
  attractions: { name: string; why: string; cost: string }[];
  stays: { area: string; type: string; perNight: Money; why: string }[];
  savingTips: string[];
  needsVerification: string[];
  request: { origin: string; destination: string; travelers: number; month?: string };
  sources: { title: string; url: string }[];
  generatedAt: string;
}

export function findTrip(input: { origin: string; destination: string; travelers: number; month?: string }) {
  return request<FinderResult>("/api/finder", { method: "POST", body: JSON.stringify(input) }, 300000);
}

export function fetchDestinations() {
  return request<{ reviewed: string; destinations: Destination[]; documents?: TravelDocuments }>("/api/destinations");
}

export function createPlan(destinationId: string, input: PlanRequest) {
  return request<TripPlan>("/api/plan", { method: "POST", body: JSON.stringify({ destinationId, ...input }) }, 300000);
}

export function sendChat(messages: ChatMessage[]) {
  const payload = messages.filter((m) => !m.error).map(({ role, content }) => ({ role, content }));
  return request<{ reply: string; sources: { title: string; url: string }[]; notices: string[]; declined: boolean }>(
    "/api/chat",
    { method: "POST", body: JSON.stringify({ messages: payload }) },
    180000,
  );
}
