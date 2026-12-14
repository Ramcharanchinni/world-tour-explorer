// Builds the plan returned to the app: an AI draft (or a template when the AI is
// unavailable) wrapped with the human checkpoints the traveller must tick off.

import type { Destination } from "./destinations.ts";
import type { ChatSource, PlanDraft, PlanRequest } from "./assistant.ts";
import { learnNotes, tripExtras } from "./tripExtras.ts";

export interface HumanCheck {
  id: string;
  label: string;
  hint: string;
}

export interface TripPlan extends PlanDraft {
  destinationId: string;
  destinationName: string;
  /** English Wikipedia page, for the app's "read more" link and summary. */
  wikiTitle: string;
  request: PlanRequest;
  /** "ai" = drafted by the model; "template" = built from the reviewed record only. */
  source: "ai" | "template";
  generatedAt: string;
  cautions: string[];
  /** Official pages the entry rules were read from. Empty unless the AI looked them up. */
  entrySources: ChatSource[];
  officialSite?: { label: string; url: string };
  checks: HumanCheck[];
}

/**
 * The checkpoints are defined here, not by the model, so no generated plan can
 * leave them out. The app will not let a trip be confirmed until all are ticked.
 */
export function humanChecks(destination: Destination, request?: Pick<PlanRequest, "children">): HumanCheck[] {
  const checks: HumanCheck[] = [
    {
      id: "entry",
      label: `I checked visa and entry rules for ${destination.country} for my passport`,
      hint: "Use the destination's official immigration or e-visa site, not a third-party agent.",
    },
    {
      id: "advisory",
      label: "I read my own government's current travel advisory",
      hint: "Safety conditions change; this plan cannot see them.",
    },
    {
      id: "prices",
      label: "I checked live transport and stay prices for my dates",
      hint: "Every figure in this plan is an estimate, not a quote.",
    },
    {
      id: "access",
      label: "I confirmed opening dates, tickets and permits for my dates",
      hint: "Look for closures, timed-entry tickets and daily visitor limits on the official site.",
    },
    {
      id: "health",
      label: "I considered health needs and travel insurance",
      hint: "Vaccinations, altitude, malaria areas and medical cover: ask a travel clinic if unsure.",
    },
    {
      id: "stay",
      label: "I read recent reviews and the cancellation terms for where I will stay",
      hint: "Check location, safety and refund rules before paying.",
    },
    {
      id: "flagged",
      label: "I went through every item under “Needs verification”",
      hint: "These are the points the plan itself is least sure about.",
    },
  ];
  if (request && request.children > 0) {
    // Placed right after the entry check, which it extends.
    checks.splice(1, 0, {
      id: "children",
      label: "I checked the documents each child needs and that the activities suit their ages",
      hint: "Own passport and visa, birth certificate, a consent letter if both parents are not travelling, and age or height limits on activities.",
    });
  }
  return checks;
}

/** Documents worth carrying on any international trip. */
export const BASE_DOCUMENTS = [
  "Passport, valid for at least six months after your return date and with blank pages (many countries require this)",
  "Visa or electronic travel authorisation, printed, if your passport needs one",
  "Return or onward ticket",
  "Proof of where you are staying: booking confirmations or your host's address",
  "Proof of funds, such as a bank card and a recent statement",
  "Travel insurance certificate with the emergency phone number",
  "Vaccination certificates if the country asks for them (for example yellow fever when arriving from a risk area)",
  "Paper and phone copies of all of these, kept apart from the originals",
];

export const CHILD_DOCUMENTS = [
  "A passport for each child, and a visa or travel authorisation where adults need one",
  "A copy of each child's birth certificate showing the parents' names",
  "A signed consent letter from any parent or guardian who is not travelling; some countries and airlines want it notarised",
  "Custody or adoption papers if they apply, and proof of relationship if your surname differs from the child's",
];

const SLOTS = ["Morning", "Afternoon", "Evening"] as const;

function range([low, high]: [number, number]): string {
  return `${low}-${high}`;
}

/** A plan built only from the reviewed record. Used when the AI is unavailable. */
export function templateDraft(destination: Destination, request: PlanRequest): PlanDraft {
  const stayRange = request.style === "budget" ? destination.stay.budgetPerNightUSD : destination.stay.midPerNightUSD;
  const nights = Math.max(request.days - 1, 1);
  const [dailyLow, dailyHigh] = destination.dailyBudgetUSD;
  const factor = request.style === "budget" ? 1 : 2;

  const route = [
    {
      step: `${request.origin} to ${destination.reach.gateway}`,
      mode: "flight",
      detail: `Search flights from ${request.origin} to the gateway. Compare a direct route with one-stop options through a major hub.`,
      estimate: "Depends on your origin and dates — check a flight search site",
    },
    ...destination.reach.steps.map((text, index) => ({
      step: `Step ${index + 1}`,
      mode: "local transport",
      detail: text,
      estimate: "See the step for typical duration",
    })),
  ];

  const extras = tripExtras[destination.id];
  const withKids = request.children > 0;
  const slot = (time: string, activity: string, transport = "") => ({ time, activity, transport });

  const itinerary = Array.from({ length: request.days }, (_, index) => {
    const day = index + 1;
    if (day === 1) {
      return {
        day,
        title: "Arrive and settle in",
        schedule: [
          slot(SLOTS[0], `Travel to ${destination.stay.base}`, "See the route steps above"),
          slot(SLOTS[1], "Check in and rest"),
          slot(SLOTS[2], withKids ? "Early dinner and an early night for the children" : "Walk around the area and eat nearby"),
        ],
      };
    }
    if (day === request.days && request.days > 2) {
      return {
        day,
        title: "Departure",
        schedule: [
          slot(SLOTS[0], "Check out and travel back to the gateway", "Reverse of the route steps"),
          slot(SLOTS[1], "Fly home"),
        ],
      };
    }
    const highlight = destination.highlights[(day - 2) % destination.highlights.length];
    const pick = withKids && extras ? extras.family.picks[(day - 2) % extras.family.picks.length] : null;
    return {
      day,
      title: highlight,
      schedule: [
        slot(SLOTS[0], highlight, "See the transport options"),
        slot(SLOTS[1], pick ? `Rest, then an easier option for the children: ${pick.charAt(0).toLowerCase()}${pick.slice(1)}` : "Leave time for weather, rest or a second look"),
        slot(SLOTS[2], "Dinner and prepare for the next day"),
      ],
    };
  });

  const generalEntry = extras?.entry ?? `Entry rules for ${destination.country} depend on your passport.`;
  const adults = request.travelers - request.children;

  return {
    overview: `${request.days} days at ${destination.name} from ${request.origin} for ${adults} adult${adults === 1 ? "" : "s"}${
      withKids ? ` and ${request.children} child${request.children === 1 ? "" : "ren"}` : ""
    }. ${destination.summary} Best time: ${destination.bestMonths}.`,
    entry: {
      summary: `General picture, not checked for your passport: ${generalEntry} What applies to you depends on your nationality${
        request.passport ? ` (${request.passport})` : ""
      } and can change, so confirm it on the official immigration site of ${destination.country} before you book.`,
      documents: BASE_DOCUMENTS,
      childDocuments: withKids ? CHILD_DOCUMENTS : [],
    },
    learn: {
      background: destination.summary,
      facts: learnNotes[destination.id]?.facts ?? [],
      etiquette: learnNotes[destination.id]?.etiquette ?? [],
    },
    route,
    options: [
      { name: "Public transport from the gateway", tradeoff: "Cheapest, but slower and tied to timetables.", recommended: request.style === "budget" && !withKids },
      {
        name: "Private transfer or rental car",
        tradeoff: withKids ? "Faster, flexible and easier with children, at a higher cost. Ask for child seats." : "Faster and flexible, at a higher cost.",
        recommended: request.style !== "budget" || withKids,
      },
    ],
    transport: (extras?.gettingAround ?? []).map((option) => ({
      ...option,
      estimate: "Fare not estimated — check locally",
    })),
    attractions: destination.highlights.map((name) => ({
      name,
      why: "One of the main sights listed for this destination.",
      timeNeeded: "Not estimated",
      cost: "Check the official site",
      kidsNote: "",
    })),
    kids: withKids && extras
      ? {
          suitability: {
            easy: "Generally easy with children.",
            moderate: "Manageable with children if you plan around the notes below.",
            demanding: "Demanding with children, especially young ones. Read the notes below before committing.",
          }[extras.family.level],
          activities: extras.family.picks,
          tips: [
            ...extras.family.notes,
            "Plan one main activity a day and keep the afternoon loose.",
            "Ask about child seats when booking cars and transfers.",
            "Carry snacks, water, sun protection and any regular medicines in hand luggage.",
          ],
        }
      : { suitability: "", activities: [], tips: [] },
    itinerary,
    stay: [
      {
        area: destination.stay.base,
        type: request.style === "budget" ? "hostel or guesthouse" : "mid-range hotel",
        pricePerNightUSD: range(stayRange),
        why: withKids ? `${destination.stay.tip} Ask for a family room and check how far it is from the sights.` : destination.stay.tip,
      },
    ],
    budget: [
      {
        item: `Stay, ${nights} night${nights === 1 ? "" : "s"} (per room)`,
        estimateUSD: `${stayRange[0] * nights}-${stayRange[1] * nights}`,
      },
      {
        item: `Daily costs for ${request.travelers} traveller${request.travelers === 1 ? "" : "s"}, ${request.days} days`,
        estimateUSD: `${dailyLow * factor * request.travelers * request.days}-${dailyHigh * factor * request.travelers * request.days}`,
      },
      { item: `Flights from ${request.origin}`, estimateUSD: "Not estimated — check live prices" },
    ],
    needsVerification: [
      `Visa and entry rules for ${destination.country} for your passport`,
      `Flight routes and fares from ${request.origin}`,
      "Current ticket prices and opening hours at the site",
      "Local transport fares and timetables",
      ...(withKids ? ["Age and height limits, child fares and child-seat availability"] : []),
      ...destination.cautions,
    ],
  };
}

export function assemblePlan(
  destination: Destination,
  request: PlanRequest,
  draft: PlanDraft,
  source: "ai" | "template",
  entrySources: ChatSource[] = [],
): TripPlan {
  return {
    ...draft,
    destinationId: destination.id,
    destinationName: destination.name,
    wikiTitle: destination.readTitle ?? destination.wikiTitle,
    request,
    source,
    generatedAt: new Date().toISOString(),
    cautions: destination.cautions,
    entrySources,
    officialSite: destination.officialSite,
    checks: humanChecks(destination, request),
  };
}
