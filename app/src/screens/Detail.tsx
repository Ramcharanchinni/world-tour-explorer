import { ScrollView, Text, View } from "react-native";
import type { Destination } from "../api";
import { Bullet, Button, ExternalLink, Notice, Section, categoryLabel, styles as ui, usd } from "../ui";
import { DestinationPhoto } from "./Explore";

export function Detail({
  destination,
  reviewed,
  onBack,
  onPlan,
}: {
  destination: Destination;
  reviewed: string;
  onBack: () => void;
  onPlan: () => void;
}) {
  return (
    <ScrollView style={ui.screen} contentContainerStyle={ui.content}>
      <Button label="‹ Back to all places" onPress={onBack} kind="secondary" style={{ alignSelf: "flex-start", marginBottom: 12 }} />
      <View style={{ borderRadius: 16, overflow: "hidden", marginBottom: 12 }}>
        <DestinationPhoto destination={destination} height={240} />
      </View>
      <Text style={ui.h1}>{destination.name}</Text>
      <Text style={[ui.muted, { marginTop: 2, marginBottom: 12 }]}>
        {destination.country} · {destination.region} · {destination.categories.map((c) => categoryLabel[c]).join(", ")}
      </Text>

      <Section title="Why go">
        <Text style={[ui.body, { flex: 0, marginBottom: 8 }]}>{destination.summary}</Text>
        {destination.highlights.map((h) => (
          <Bullet key={h}>{h}</Bullet>
        ))}
        <Text style={[ui.muted, { marginTop: 8 }]}>Best time: {destination.bestMonths}</Text>
      </Section>

      <Section title="How to get there">
        <Text style={[ui.muted, { marginBottom: 8 }]}>Gateway: {destination.reach.gateway}</Text>
        {destination.reach.steps.map((step, index) => (
          <View key={step} style={ui.bulletRow}>
            <Text style={[ui.bulletDot, { width: 22 }]}>{index + 1}.</Text>
            <Text style={ui.body}>{step}</Text>
          </View>
        ))}
      </Section>

      <Section title="Affordable stays">
        <Text style={[ui.body, { flex: 0 }]}>Where to base yourself: {destination.stay.base}</Text>
        <Text style={[ui.body, { flex: 0, marginTop: 6 }]}>
          Hostel or guesthouse: about {usd(destination.stay.budgetPerNightUSD)} a night
        </Text>
        <Text style={[ui.body, { flex: 0 }]}>Mid-range hotel: about {usd(destination.stay.midPerNightUSD)} a night</Text>
        <Text style={[ui.body, { flex: 0 }]}>Daily spend on a budget: about {usd(destination.dailyBudgetUSD)} per person</Text>
        <Text style={[ui.muted, { marginTop: 8 }]}>{destination.stay.tip}</Text>
      </Section>

      <Section title="Know before you go">
        {destination.cautions.map((c) => (
          <Bullet key={c}>{c}</Bullet>
        ))}
        {destination.officialSite ? (
          <View style={{ marginTop: 8 }}>
            <ExternalLink label={destination.officialSite.label} url={destination.officialSite.url} />
          </View>
        ) : null}
      </Section>

      <Notice>
        Prices are estimates in US dollars, last reviewed {reviewed}. Rules, schedules and prices change — confirm them with
        official sources before you decide.
      </Notice>

      <Button label="Plan a trip here" onPress={onPlan} />
      <View style={{ marginTop: 12, marginBottom: 24 }}>
        <ExternalLink
          label="Photo and more background on Wikipedia"
          url={`https://en.wikipedia.org/wiki/${encodeURIComponent(destination.wikiTitle)}`}
        />
      </View>
    </ScrollView>
  );
}
