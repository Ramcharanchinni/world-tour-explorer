import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { findTrip, type FinderResult, type FinderRoute, type LegMode } from "../api";
import { Bullet, Button, Chip, ExternalLink, Notice, Section, colors, styles as ui } from "../ui";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MAX_DESTINATIONS = 3;

// Colour-blind-checked categorical colours, one per way of travelling. Waiting is
// neutral grey so it reads as "not moving". Colour is never the only cue: every
// leg is also listed by name under its bar.
const modeStyle: Record<LegMode, { label: string; color: string }> = {
  flight: { label: "Flight", color: "#257de0" },
  train: { label: "Train", color: "#f47230" },
  bus: { label: "Bus", color: "#00b894" },
  car: { label: "Car or taxi", color: "#f2a600" },
  ferry: { label: "Ferry", color: "#ee7fac" },
  wait: { label: "Layover or transfer", color: "#b8c0be" },
};
const modeOrder: LegMode[] = ["flight", "train", "bus", "car", "ferry", "wait"];

function hoursLabel(hours: number): string {
  const whole = Math.floor(hours);
  const minutes = Math.round((hours - whole) * 60);
  if (whole === 0) return `${minutes} min`;
  return minutes === 0 ? `${whole} h` : `${whole} h ${minutes} min`;
}

function usdRange(value: { lowUSD: number; highUSD: number }): string {
  if (value.highUSD === 0) return "not found";
  const format = (n: number) => `$${n.toLocaleString("en-US")}`;
  return value.lowUSD === value.highUSD ? format(value.lowUSD) : `${format(value.lowUSD)}–${format(value.highUSD)}`;
}

function parseDestinations(text: string): string[] {
  const seen = new Set<string>();
  return text
    .split(/[\n;]+/)
    .map((part) => part.trim())
    .filter((part) => {
      const key = part.toLowerCase();
      if (part.length < 2 || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

/** One horizontal bar per route on a shared hour scale, split into legs. */
function TimeChart({ routes }: { routes: FinderRoute[] }) {
  const [active, setActive] = useState<{ route: number; leg: number } | null>(null);
  const longest = Math.max(...routes.map((r) => r.totalHours), 1);
  const usedModes = modeOrder.filter((mode) => routes.some((r) => r.legs.some((leg) => leg.mode === mode)));

  return (
    <View>
      <View style={chart.legend}>
        {usedModes.map((mode) => (
          <View key={mode} style={chart.legendItem}>
            <View style={[chart.swatch, { backgroundColor: modeStyle[mode].color }]} />
            <Text style={ui.muted}>{modeStyle[mode].label}</Text>
          </View>
        ))}
      </View>

      {routes.map((route, routeIndex) => (
        <View key={route.name} style={chart.row}>
          <Text style={chart.rowLabel}>
            {route.name}
            {route.bestFare ? " · Best fare" : ""}
            {route.fastest ? " · Fastest" : ""}
          </Text>
          <View style={chart.barLine}>
            <View style={[chart.bar, { flex: route.totalHours }]}>
              {route.legs.map((leg, legIndex) => {
                const isActive = active?.route === routeIndex && active.leg === legIndex;
                return (
                  <Pressable
                    key={legIndex}
                    onPress={() => setActive(isActive ? null : { route: routeIndex, leg: legIndex })}
                    onHoverIn={() => setActive({ route: routeIndex, leg: legIndex })}
                    onHoverOut={() => setActive(null)}
                    accessibilityRole="button"
                    accessibilityLabel={`${modeStyle[leg.mode].label}, ${leg.from} to ${leg.to}, ${hoursLabel(leg.hours)}`}
                    style={[
                      chart.segment,
                      { flex: leg.hours, backgroundColor: modeStyle[leg.mode].color, opacity: active && !isActive && active.route === routeIndex ? 0.45 : 1 },
                      legIndex === 0 && chart.segmentFirst,
                      legIndex === route.legs.length - 1 && chart.segmentLast,
                    ]}
                  />
                );
              })}
            </View>
            <Text style={chart.total}>{hoursLabel(route.totalHours)}</Text>
            <View style={{ flex: Math.max(longest - route.totalHours, 0) }} />
          </View>

          {/* The same data as text, so nothing depends on colour or hover. */}
          {route.legs.map((leg, legIndex) => {
            const isActive = active?.route === routeIndex && active.leg === legIndex;
            return (
              <View key={legIndex} style={[chart.legRow, isActive && chart.legRowActive]}>
                <View style={[chart.swatch, { backgroundColor: modeStyle[leg.mode].color, marginTop: 4 }]} />
                <Text style={[ui.muted, { flex: 1 }]}>
                  {modeStyle[leg.mode].label}: {leg.from} to {leg.to}
                  {leg.note ? ` — ${leg.note}` : ""}
                </Text>
                <Text style={chart.legHours}>{hoursLabel(leg.hours)}</Text>
              </View>
            );
          })}
        </View>
      ))}
      <Text style={ui.muted}>Typical door-to-door times. Tap or hover a segment to highlight its leg.</Text>
    </View>
  );
}

function Result({ result }: { result: FinderResult }) {
  const best = result.routes.find((r) => r.bestFare);
  const cheapestStay = [...result.stays].filter((s) => s.perNight.highUSD > 0).sort((a, b) => a.perNight.lowUSD - b.perNight.lowUSD)[0];

  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={[ui.h1, { fontSize: 20, marginBottom: 4 }]}>{result.destination}</Text>
      <Text style={[ui.muted, { marginBottom: 10 }]}>
        From {result.request.origin}
        {result.request.month ? ` · ${result.request.month}` : ""} · {result.request.travelers} traveller
        {result.request.travelers === 1 ? "" : "s"} · researched {result.generatedAt.slice(0, 10)}
      </Text>

      {best ? (
        <View style={local.bestFare}>
          <Text style={local.bestFareLabel}>Best fare found</Text>
          <Text style={local.bestFareValue}>{usdRange(best.perPerson)} per person, one way</Text>
          <Text style={[ui.body, { flex: 0 }]}>
            {best.name} · about {hoursLabel(best.totalHours)} door to door
          </Text>
          {cheapestStay ? (
            <Text style={[ui.body, { flex: 0 }]}>
              Stay from {usdRange(cheapestStay.perNight)} a night ({cheapestStay.type}, {cheapestStay.area})
            </Text>
          ) : null}
          <Text style={[ui.muted, { marginTop: 6 }]}>
            Indicative prices found by web search, not a quote or a booking. Check live prices before you decide.
          </Text>
        </View>
      ) : null}

      <Section title="Overview">
        <Text style={[ui.body, { flex: 0 }]}>{result.summary}</Text>
      </Section>

      {result.routes.length > 0 ? (
        <Section title="Best ways to reach">
          {result.routes.map((route) => (
            <View key={route.name} style={local.item}>
              <Text style={local.itemTitle}>
                {route.name}
                {route.bestFare ? <Text style={{ color: colors.brand }}> · Best fare</Text> : null}
                {route.fastest ? <Text style={{ color: colors.brand }}> · Fastest</Text> : null}
              </Text>
              <Text style={[ui.body, { flex: 0 }]}>
                {usdRange(route.perPerson)} per person · {hoursLabel(route.totalHours)}
              </Text>
              <Text style={ui.muted}>{route.why}</Text>
            </View>
          ))}
        </Section>
      ) : null}

      {result.routes.length > 0 ? (
        <Section title="Travel time chart">
          <TimeChart routes={result.routes} />
        </Section>
      ) : null}

      <Section title="Airfares">
        {result.airfares.length === 0 ? (
          <Text style={[ui.body, { flex: 0 }]}>No current fare was found for this route. Check a flight search site for your dates.</Text>
        ) : null}
        {result.airfares.map((fare) => (
          <View key={`${fare.route}-${fare.trip}`} style={local.item}>
            <Text style={local.itemTitle}>{fare.route}</Text>
            <Text style={[ui.body, { flex: 0 }]}>
              {usdRange(fare.perPerson)} per person, {fare.trip}
              {result.request.travelers > 1
                ? ` · about ${usdRange({ lowUSD: fare.perPerson.lowUSD * result.request.travelers, highUSD: fare.perPerson.highUSD * result.request.travelers })} for ${result.request.travelers}`
                : ""}
            </Text>
            {fare.airlines.length > 0 ? <Text style={ui.muted}>Airlines: {fare.airlines.join(", ")}</Text> : null}
            {fare.cheapestWhen ? <Text style={ui.muted}>Cheapest: {fare.cheapestWhen}</Text> : null}
            <Text style={ui.muted}>Basis: {fare.basis}</Text>
          </View>
        ))}
      </Section>

      <Section title="Local attractions">
        {result.attractions.map((place) => (
          <View key={place.name} style={local.item}>
            <Text style={local.itemTitle}>{place.name}</Text>
            <Text style={[ui.body, { flex: 0 }]}>{place.why}</Text>
            {place.cost ? <Text style={ui.muted}>{place.cost}</Text> : null}
          </View>
        ))}
      </Section>

      <Section title="Places to stay">
        {result.stays.map((stay) => (
          <View key={`${stay.area}-${stay.type}`} style={local.item}>
            <Text style={local.itemTitle}>
              {stay.area} · {stay.type}
            </Text>
            <Text style={[ui.body, { flex: 0 }]}>{usdRange(stay.perNight)} a night</Text>
            <Text style={ui.muted}>{stay.why}</Text>
          </View>
        ))}
      </Section>

      {result.savingTips.length > 0 ? (
        <Section title="Ways to pay less">
          {result.savingTips.map((tip) => (
            <Bullet key={tip}>{tip}</Bullet>
          ))}
        </Section>
      ) : null}

      <Section title="Check before you decide">
        {result.needsVerification.map((item) => (
          <Bullet key={item}>{item}</Bullet>
        ))}
        <Bullet>Live fares and room prices for your exact dates</Bullet>
        <Bullet>Visa and entry rules for your passport, on the official government site</Bullet>
        {result.sources.length > 0 ? <Text style={[ui.muted, { marginTop: 8 }]}>Sources used</Text> : null}
        {result.sources.map((source) => (
          <ExternalLink key={source.url} label={source.title} url={source.url} />
        ))}
      </Section>
    </View>
  );
}

type Slot = { destination: string; state: "loading" } | { destination: string; state: "error"; message: string } | { destination: string; state: "done"; result: FinderResult };

export function Finder() {
  const [origin, setOrigin] = useState("");
  const [destinationText, setDestinationText] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [month, setMonth] = useState<string | undefined>(undefined);
  const [slots, setSlots] = useState<Slot[]>([]);

  const destinations = parseDestinations(destinationText);
  const busy = slots.some((slot) => slot.state === "loading");
  const tooMany = destinations.length > MAX_DESTINATIONS;
  const canSubmit = origin.trim().length >= 2 && destinations.length > 0 && !tooMany && !busy;

  function submit() {
    const wanted = destinations;
    const from = origin.trim();
    setSlots(wanted.map((destination) => ({ destination, state: "loading" })));
    wanted.forEach((destination, index) => {
      findTrip({ origin: from, destination, travelers, month })
        .then((result): Slot => ({ destination, state: "done", result }))
        .catch((e): Slot => ({ destination, state: "error", message: e instanceof Error ? e.message : "Something went wrong." }))
        .then((slot) => setSlots((current) => current.map((existing, i) => (i === index ? slot : existing))));
    });
  }

  return (
    <ScrollView style={ui.screen} contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
      <Text style={ui.h1}>Trip finder</Text>
      <Text style={[ui.muted, { marginTop: 4, marginBottom: 12 }]}>
        Name anywhere you want to explore. You get the best ways to reach it, airfares, attractions, places to stay and a travel
        time chart, with the lowest fare picked out.
      </Text>

      <Section title="Starting from">
        <TextInput
          style={ui.input}
          placeholder="City, country (for example: Hyderabad, India)"
          placeholderTextColor={colors.muted}
          value={origin}
          onChangeText={setOrigin}
          maxLength={80}
          accessibilityLabel="Starting city"
        />
      </Section>

      <Section title="Destinations to explore">
        <TextInput
          style={[ui.input, { minHeight: 84, textAlignVertical: "top" }]}
          placeholder={"One place per line, up to 3\nBali, Indonesia\nSantorini, Greece"}
          placeholderTextColor={colors.muted}
          value={destinationText}
          onChangeText={setDestinationText}
          maxLength={260}
          multiline
          accessibilityLabel="Destinations"
        />
        {tooMany ? <Text style={[ui.muted, { color: colors.danger, marginTop: 6 }]}>Enter up to {MAX_DESTINATIONS} places at a time.</Text> : null}
      </Section>

      <Section title="Trip details">
        <View style={local.stepper}>
          <Text style={[ui.body, { flex: 1 }]}>Travellers</Text>
          <Button label="−" kind="secondary" disabled={travelers <= 1} onPress={() => setTravelers(travelers - 1)} style={local.stepButton} />
          <Text style={local.stepValue}>{travelers}</Text>
          <Button label="+" kind="secondary" disabled={travelers >= 12} onPress={() => setTravelers(travelers + 1)} style={local.stepButton} />
        </View>
        <Text style={[ui.muted, { marginTop: 8, marginBottom: 8 }]}>Month (optional)</Text>
        <View style={local.wrap}>
          {months.map((m) => (
            <Chip key={m} label={m.slice(0, 3)} active={month === m} onPress={() => setMonth(month === m ? undefined : m)} />
          ))}
        </View>
      </Section>

      <Button label={busy ? "Researching…" : "Find my best options"} onPress={submit} disabled={!canSubmit} style={{ marginBottom: 16 }} />

      {slots.map((slot, index) => (
        <View key={`${index}-${slot.destination}`}>
          {slot.state === "loading" ? (
            <View style={local.loading}>
              <ActivityIndicator color={colors.brand} />
              <Text style={[ui.muted, { marginLeft: 10, flex: 1 }]}>
                Researching {slot.destination}: routes, fares and stays. This usually takes one to two minutes.
              </Text>
            </View>
          ) : null}
          {slot.state === "error" ? (
            <Notice kind="danger">
              {slot.destination}: {slot.message}
            </Notice>
          ) : null}
          {slot.state === "done" ? <Result result={slot.result} /> : null}
        </View>
      ))}
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const chart = StyleSheet.create({
  legend: { flexDirection: "row", flexWrap: "wrap", marginBottom: 10 },
  legendItem: { flexDirection: "row", alignItems: "center", marginRight: 14, marginBottom: 4 },
  swatch: { width: 10, height: 10, borderRadius: 3, marginRight: 6 },
  row: { marginBottom: 16 },
  rowLabel: { fontSize: 14, fontWeight: "700", color: colors.ink, marginBottom: 6 },
  barLine: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  // The 2px gap between segments is the card surface showing through.
  bar: { flexDirection: "row", height: 18, gap: 2 },
  segment: { height: 18, minWidth: 3 },
  segmentFirst: { borderTopLeftRadius: 4, borderBottomLeftRadius: 4 },
  segmentLast: { borderTopRightRadius: 4, borderBottomRightRadius: 4 },
  total: { marginLeft: 8, fontSize: 13, fontWeight: "700", color: colors.ink },
  legRow: { flexDirection: "row", alignItems: "flex-start", paddingVertical: 2, paddingHorizontal: 4, borderRadius: 6 },
  legRowActive: { backgroundColor: colors.bg },
  legHours: { fontSize: 13, color: colors.ink, marginLeft: 8, fontVariant: ["tabular-nums"] },
});

const local = StyleSheet.create({
  wrap: { flexDirection: "row", flexWrap: "wrap" },
  stepper: { flexDirection: "row", alignItems: "center" },
  stepButton: { paddingVertical: 6, paddingHorizontal: 16 },
  stepValue: { width: 44, textAlign: "center", fontSize: 17, fontWeight: "700", color: colors.ink },
  loading: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  bestFare: { backgroundColor: colors.brandSoft, borderRadius: 14, padding: 16, marginBottom: 12 },
  bestFareLabel: { fontSize: 13, fontWeight: "700", color: colors.brand, marginBottom: 2 },
  bestFareValue: { fontSize: 22, fontWeight: "800", color: colors.ink, marginBottom: 4 },
  item: { marginBottom: 12 },
  itemTitle: { fontSize: 15, fontWeight: "700", color: colors.ink, marginBottom: 2 },
});
