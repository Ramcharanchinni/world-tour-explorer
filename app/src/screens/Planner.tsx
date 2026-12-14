import { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { CHILD_AGE_BANDS, createPlan, type ChildAgeBand, type Destination, type TripPlan } from "../api";
import { Button, Chip, Notice, Section, colors, styles as ui } from "../ui";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <View style={local.stepper}>
      <Text style={[ui.body, { flex: 1 }]}>{label}</Text>
      <Button label="−" kind="secondary" disabled={value <= min} onPress={() => onChange(value - 1)} style={local.stepButton} />
      <Text style={local.stepValue} accessibilityLabel={`${label}: ${value}`}>
        {value}
      </Text>
      <Button label="+" kind="secondary" disabled={value >= max} onPress={() => onChange(value + 1)} style={local.stepButton} />
    </View>
  );
}

export function Planner({
  destinations,
  selectedId,
  onSelect,
  onPlanReady,
}: {
  destinations: Destination[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onPlanReady: (plan: TripPlan) => void;
}) {
  const [origin, setOrigin] = useState("");
  const [days, setDays] = useState(5);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [childAges, setChildAges] = useState<ChildAgeBand[]>([]);
  const [passport, setPassport] = useState("");
  const [style, setStyle] = useState<"budget" | "mid">("budget");
  const [month, setMonth] = useState<string | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selected = destinations.find((d) => d.id === selectedId) ?? null;
  const canSubmit = !!selected && origin.trim().length >= 2 && !busy;

  async function submit() {
    if (!selected) return;
    setBusy(true);
    setError(null);
    try {
      const plan = await createPlan(selected.id, {
        origin: origin.trim(),
        days,
        travelers: adults + children,
        children,
        childAges: children > 0 ? childAges : [],
        passport: passport.trim() || undefined,
        style,
        month,
      });
      onPlanReady(plan);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not build the plan.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollView style={ui.screen} contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled">
      <Text style={ui.h1}>Plan a trip</Text>
      <Text style={[ui.muted, { marginTop: 4, marginBottom: 12 }]}>
        Get a step-by-step draft: background on the place, entry documents, route, local transport, attractions, a timed schedule, stays and budget, with
        options for children. You review and verify it before deciding anything.
      </Text>

      <Section title="Where to?">
        <View style={local.wrap}>
          {destinations.map((d) => (
            <Chip key={d.id} label={d.name} active={d.id === selectedId} onPress={() => onSelect(d.id)} />
          ))}
        </View>
        {destinations.length === 0 ? <Text style={ui.muted}>Places are still loading.</Text> : null}
      </Section>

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

      <Section title="Passport country (optional)">
        <TextInput
          style={ui.input}
          placeholder="Country that issued your passports (for example: India)"
          placeholderTextColor={colors.muted}
          value={passport}
          onChangeText={setPassport}
          maxLength={80}
          accessibilityLabel="Passport country"
        />
        <Text style={[ui.muted, { marginTop: 6 }]}>
          Used only to look up visa and entry rules. Never enter a passport number.
        </Text>
      </Section>

      <Section title="Trip details">
        <Stepper label="Days" value={days} min={1} max={30} onChange={setDays} />
        <Stepper label="Adults" value={adults} min={1} max={12 - children} onChange={setAdults} />
        <Stepper label="Children (under 18)" value={children} min={0} max={Math.min(11, 12 - adults)} onChange={setChildren} />
        {children > 0 ? (
          <>
            <Text style={[ui.muted, { marginTop: 4, marginBottom: 8 }]}>Children's ages (pick all that apply)</Text>
            <View style={local.wrap}>
              {CHILD_AGE_BANDS.map((band) => (
                <Chip
                  key={band}
                  label={band === "under 2" ? "Under 2" : band.replace("-", "–")}
                  active={childAges.includes(band)}
                  onPress={() => setChildAges((ages) => (ages.includes(band) ? ages.filter((a) => a !== band) : [...ages, band]))}
                />
              ))}
            </View>
          </>
        ) : null}
        <Text style={[ui.muted, { marginTop: 8, marginBottom: 8 }]}>Travel style</Text>
        <View style={local.wrap}>
          <Chip label="Budget" active={style === "budget"} onPress={() => setStyle("budget")} />
          <Chip label="Mid-range" active={style === "mid"} onPress={() => setStyle("mid")} />
        </View>
        <Text style={[ui.muted, { marginTop: 8, marginBottom: 8 }]}>Month (optional)</Text>
        <View style={local.wrap}>
          {months.map((m) => (
            <Chip key={m} label={m.slice(0, 3)} active={month === m} onPress={() => setMonth(month === m ? undefined : m)} />
          ))}
        </View>
      </Section>

      {error ? <Notice kind="danger">{error}</Notice> : null}
      {busy ? (
        <View style={local.busy}>
          <ActivityIndicator color={colors.brand} />
          <Text style={[ui.muted, { marginLeft: 10 }]}>Drafting your plan. This can take a few minutes.</Text>
        </View>
      ) : null}
      <Button label="Draft my plan" onPress={submit} disabled={!canSubmit} style={{ marginBottom: 24 }} />
    </ScrollView>
  );
}

const local = StyleSheet.create({
  wrap: { flexDirection: "row", flexWrap: "wrap" },
  stepper: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  stepButton: { paddingVertical: 6, paddingHorizontal: 16 },
  stepValue: { width: 44, textAlign: "center", fontSize: 17, fontWeight: "700", color: colors.ink },
  busy: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
});
