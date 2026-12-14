import AsyncStorage from "@react-native-async-storage/async-storage";
import type { TripPlan } from "./api";

export interface SavedTrip {
  id: string;
  plan: TripPlan;
  /** Ids of the human checks the traveller has ticked. */
  checked: string[];
  /** A trip only becomes "decided" by an explicit tap after every check is ticked. */
  status: "draft" | "decided";
  decidedAt?: string;
}

const KEY = "wte.trips.v1";

export async function loadTrips(): Promise<SavedTrip[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveTrips(trips: SavedTrip[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(trips));
  } catch {
    // Storage can be unavailable (private browsing); the trip stays in memory.
  }
}

export function newTrip(plan: TripPlan): SavedTrip {
  return { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, plan, checked: [], status: "draft" };
}

export function allChecked(trip: SavedTrip): boolean {
  return trip.plan.checks.every((check) => trip.checked.includes(check.id));
}

/** Toggling a check off always sends a decided trip back to draft. */
export function toggleCheck(trip: SavedTrip, checkId: string): SavedTrip {
  const checked = trip.checked.includes(checkId)
    ? trip.checked.filter((id) => id !== checkId)
    : [...trip.checked, checkId];
  const next: SavedTrip = { ...trip, checked };
  if (!allChecked(next)) {
    next.status = "draft";
    next.decidedAt = undefined;
  }
  return next;
}

export function decide(trip: SavedTrip): SavedTrip {
  if (!allChecked(trip)) return trip;
  return { ...trip, status: "decided", decidedAt: new Date().toISOString() };
}
