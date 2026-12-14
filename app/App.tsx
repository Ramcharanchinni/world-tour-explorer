import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { fetchDestinations, type Destination, type TravelDocuments, type TripPlan } from "./src/api";
import { Chat } from "./src/screens/Chat";
import { Detail } from "./src/screens/Detail";
import { Explore } from "./src/screens/Explore";
import { Finder } from "./src/screens/Finder";
import { Planner } from "./src/screens/Planner";
import { TripList, TripView } from "./src/screens/Trips";
import { WorkVisas } from "./src/screens/WorkVisas";
import { decide, loadTrips, newTrip, saveTrips, toggleCheck, type SavedTrip } from "./src/trips";
import { colors } from "./src/ui";

type Tab = "explore" | "finder" | "plan" | "chat" | "trips" | "work-visas";
const tabs: { key: Tab; label: string; icon: string; color: string }[] = [
  { key: "explore", label: "Explore", icon: "🌍", color: "#0B63CE" },
  { key: "finder", label: "Finder", icon: "✈️", color: "#C8451B" },
  { key: "plan", label: "Plan", icon: "🗺️", color: "#12754A" },
  { key: "chat", label: "Ask", icon: "💬", color: "#5B3FD1" },
  { key: "trips", label: "My trips", icon: "🧳", color: "#B0246E" },
  { key: "work-visas", label: "Work visas", icon: "💼", color: "#0C7C6E" },
];

// On the web each page has its own address (for example /#/work-visas) so it can be linked and bookmarked.
function tabFromAddress(): Tab {
  if (Platform.OS !== "web" || typeof window === "undefined") return "explore";
  const name = window.location.hash.replace(/^#\/?/, "");
  return tabs.some((t) => t.key === name) ? (name as Tab) : "explore";
}

export default function App() {
  const [tab, setTab] = useState<Tab>(tabFromAddress);

  useEffect(() => {
    if (Platform.OS !== "web" || typeof window === "undefined") return;
    const wanted = `#/${tab}`;
    if (window.location.hash !== wanted) window.history.pushState(null, "", wanted);
    const onChange = () => setTab(tabFromAddress());
    window.addEventListener("popstate", onChange);
    window.addEventListener("hashchange", onChange);
    return () => {
      window.removeEventListener("popstate", onChange);
      window.removeEventListener("hashchange", onChange);
    };
  }, [tab]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [reviewed, setReviewed] = useState("");
  const [documents, setDocuments] = useState<TravelDocuments | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDestinationId, setOpenDestinationId] = useState<string | null>(null);
  const [planDestinationId, setPlanDestinationId] = useState<string | null>(null);
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [openTripId, setOpenTripId] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchDestinations()
      .then((data) => {
        setDestinations(data.destinations);
        setReviewed(data.reviewed);
        setDocuments(data.documents ?? null);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load places."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    loadTrips().then(setTrips);
  }, [load]);

  // Always derive from the latest state so quick successive taps are not lost.
  function updateTrips(change: (current: SavedTrip[]) => SavedTrip[]) {
    setTrips((current) => {
      const next = change(current);
      void saveTrips(next);
      return next;
    });
  }

  function onPlanReady(plan: TripPlan) {
    const trip = newTrip(plan);
    updateTrips((current) => [trip, ...current]);
    setOpenTripId(trip.id);
    setTab("trips");
  }

  const openDestination = destinations.find((d) => d.id === openDestinationId) ?? null;
  const openTrip = trips.find((t) => t.id === openTripId) ?? null;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={local.root} edges={["top", "left", "right", "bottom"]}>
        <StatusBar style="dark" />
        <View style={local.body}>
          {/* Every tab stays mounted so chat history and form inputs survive tab switches. */}
          <View style={[local.pane, tab !== "explore" && local.hidden]}>
            {openDestination ? (
              <Detail
                destination={openDestination}
                reviewed={reviewed}
                documents={documents}
                onBack={() => setOpenDestinationId(null)}
                onPlan={() => {
                  setPlanDestinationId(openDestination.id);
                  setTab("plan");
                }}
              />
            ) : (
              <Explore
                destinations={destinations}
                loading={loading}
                error={error}
                onRetry={load}
                onOpen={(d) => setOpenDestinationId(d.id)}
                onFindAnywhere={() => setTab("finder")}
                documents={documents}
              />
            )}
          </View>
          <View style={[local.pane, tab !== "finder" && local.hidden]}>
            <Finder />
          </View>
          <View style={[local.pane, tab !== "plan" && local.hidden]}>
            <Planner destinations={destinations} selectedId={planDestinationId} onSelect={setPlanDestinationId} onPlanReady={onPlanReady} />
          </View>
          <View style={[local.pane, tab !== "chat" && local.hidden]}>
            <Chat />
          </View>
          <View style={[local.pane, tab !== "trips" && local.hidden]}>
            {openTrip ? (
              <TripView
                trip={openTrip}
                onBack={() => setOpenTripId(null)}
                onToggle={(checkId) => updateTrips((current) => current.map((t) => (t.id === openTrip.id ? toggleCheck(t, checkId) : t)))}
                onDecide={() => updateTrips((current) => current.map((t) => (t.id === openTrip.id ? decide(t) : t)))}
                onDelete={() => {
                  updateTrips((current) => current.filter((t) => t.id !== openTrip.id));
                  setOpenTripId(null);
                }}
              />
            ) : (
              <TripList trips={trips} onOpen={setOpenTripId} onStartPlanning={() => setTab("plan")} />
            )}
          </View>
          <View style={[local.pane, tab !== "work-visas" && local.hidden]}>
            <WorkVisas />
          </View>
        </View>

        <View style={local.tabBar} accessibilityRole="tablist">
          {tabs.map((t) => (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === t.key }}
              style={local.tab}
            >
              <Text style={[local.tabIcon, tab !== t.key && { opacity: 0.55 }]}>{t.icon}</Text>
              <Text style={[local.tabText, tab === t.key && { color: t.color }]}>{t.label}</Text>
              <View style={[local.tabMark, tab === t.key && { backgroundColor: t.color }]} />
            </Pressable>
          ))}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const local = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { flex: 1 },
  pane: { flex: 1 },
  hidden: { display: "none" },
  tabBar: { flexDirection: "row", borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.card },
  tab: { flex: 1, alignItems: "center", paddingTop: 8, paddingBottom: 6 },
  tabIcon: { fontSize: 18, marginBottom: 2 },
  tabText: { fontSize: 12, textAlign: "center", color: colors.muted, fontWeight: "600" },
  tabMark: { marginTop: 4, height: 3, width: 28, borderRadius: 2, backgroundColor: "transparent" },
});
