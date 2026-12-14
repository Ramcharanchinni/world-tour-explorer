import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { allChecked, type SavedTrip } from "../trips";
import { Banner, Bullet, Button, ExternalLink, Notice, Section, colors, styles as ui, useWikiSummary } from "../ui";

function StatusBadge({ trip }: { trip: SavedTrip }) {
  const decided = trip.status === "decided";
  return (
    <View style={[local.badge, { backgroundColor: decided ? colors.brandSoft : colors.warnSoft }]}>
      <Text style={{ color: decided ? colors.brand : colors.warn, fontWeight: "700", fontSize: 12 }}>
        {decided ? "Decided — checks complete" : `Draft — ${trip.checked.length} of ${trip.plan.checks.length} checks done`}
      </Text>
    </View>
  );
}

export function TripList({ trips, onOpen, onStartPlanning }: { trips: SavedTrip[]; onOpen: (id: string) => void; onStartPlanning: () => void }) {
  return (
    <ScrollView style={ui.screen} contentContainerStyle={ui.content}>
      <Banner
        tone="berry"
        title="My trips"
        subtitle="Plans stay as drafts until you have completed every check yourself. They are saved on this device only."
      />
      {trips.length === 0 ? (
        <Section title="No trips yet">
          <Text style={[ui.body, { flex: 0, marginBottom: 12 }]}>Draft a plan and it will appear here for you to review.</Text>
          <Button label="Plan a trip" onPress={onStartPlanning} />
        </Section>
      ) : null}
      {trips.map((trip) => (
        <Pressable key={trip.id} onPress={() => onOpen(trip.id)} accessibilityRole="button" style={ui.section}>
          <Text style={ui.sectionTitle}>{trip.plan.destinationName}</Text>
          <Text style={[ui.muted, { marginBottom: 8 }]}>
            {trip.plan.request.days} days from {trip.plan.request.origin} · {trip.plan.request.travelers} traveller
            {trip.plan.request.travelers === 1 ? "" : "s"}
          </Text>
          <StatusBadge trip={trip} />
        </Pressable>
      ))}
    </ScrollView>
  );
}

export function TripView({
  trip,
  onBack,
  onToggle,
  onDecide,
  onDelete,
}: {
  trip: SavedTrip;
  onBack: () => void;
  onToggle: (checkId: string) => void;
  onDecide: () => void;
  onDelete: () => void;
}) {
  const { plan } = trip;
  const ready = allChecked(trip);
  const decided = trip.status === "decided";
  const wiki = useWikiSummary(plan.wikiTitle ?? "");

  return (
    <ScrollView style={ui.screen} contentContainerStyle={ui.content}>
      <Button label="‹ Back to my trips" onPress={onBack} kind="secondary" style={{ alignSelf: "flex-start", marginBottom: 12 }} />
      <Text style={ui.h1}>{plan.destinationName}</Text>
      <Text style={[ui.muted, { marginTop: 2, marginBottom: 8 }]}>
        {plan.request.days} days from {plan.request.origin} · {plan.request.travelers} traveller{plan.request.travelers === 1 ? "" : "s"}
        {plan.request.children ? ` (${plan.request.children} child${plan.request.children === 1 ? "" : "ren"})` : ""} ·{" "}
        {plan.request.style === "budget" ? "Budget" : "Mid-range"}
        {plan.request.month ? ` · ${plan.request.month}` : ""}
      </Text>
      <StatusBadge trip={trip} />

      <View style={{ height: 12 }} />
      {plan.source === "ai" ? (
        <Notice>
          This draft was written by AI from our reviewed destination notes. It has no live prices or schedules and can be wrong.
          Use the checklist at the bottom before you decide.
        </Notice>
      ) : (
        <Notice kind="info">
          This is a basic plan built from our reviewed destination notes (the AI planner was not available). It does not include
          flight details for your route.
        </Notice>
      )}

      <Section title="Overview">
        <Text style={[ui.body, { flex: 0 }]}>{plan.overview}</Text>
      </Section>

      {plan.learn ? (
        <Section title="Learn about the place" tone="violet">
          <Text style={[ui.body, { flex: 0, marginBottom: 8 }]}>{plan.learn.background}</Text>
          {plan.learn.facts.length > 0 ? <Text style={local.legTitle}>Worth knowing before you go</Text> : null}
          {plan.learn.facts.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
          {plan.learn.etiquette.length > 0 ? <Text style={[local.legTitle, { marginTop: 8 }]}>Being a good visitor</Text> : null}
          {plan.learn.etiquette.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
          {wiki.extract ? (
            <View style={{ marginTop: 8 }}>
              <Text style={local.legTitle}>From Wikipedia</Text>
              <Text style={[ui.body, { flex: 0 }]}>{wiki.extract}</Text>
            </View>
          ) : null}
          {plan.wikiTitle ? (
            <View style={{ marginTop: 8 }}>
              <ExternalLink label="Read the full Wikipedia article" url={`https://en.wikipedia.org/wiki/${encodeURIComponent(plan.wikiTitle)}`} />
            </View>
          ) : null}
        </Section>
      ) : null}

      {plan.entry ? (
        <Section title="Immigration and documents to carry" tone="sunset">
          <Text style={[ui.body, { flex: 0, marginBottom: 8 }]}>{plan.entry.summary}</Text>
          <Text style={local.legTitle}>Carry for every traveller</Text>
          {plan.entry.documents.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
          {plan.entry.childDocuments.length > 0 ? (
            <View style={{ marginTop: 8 }}>
              <Text style={local.legTitle}>Extra for children</Text>
              {plan.entry.childDocuments.map((item) => (
                <Bullet key={item}>{item}</Bullet>
              ))}
            </View>
          ) : null}
          {plan.entrySources && plan.entrySources.length > 0 ? (
            <View style={{ marginTop: 8 }}>
              <Text style={ui.muted}>Read from:</Text>
              {plan.entrySources.map((source) => (
                <ExternalLink key={source.url} label={source.title} url={source.url} />
              ))}
            </View>
          ) : null}
          <Notice kind="info">
            Border officers make the final decision. Confirm these rules on the official immigration site before you book.
          </Notice>
        </Section>
      ) : null}

      <Section title="How to get there, step by step" tone="ocean">
        {plan.route.map((leg, index) => (
          <View key={`${index}-${leg.step}`} style={local.leg}>
            <Text style={local.legTitle}>
              {index + 1}. {leg.step} <Text style={ui.muted}>({leg.mode})</Text>
            </Text>
            <Text style={[ui.body, { flex: 0 }]}>{leg.detail}</Text>
            <Text style={ui.muted}>{leg.estimate}</Text>
          </View>
        ))}
      </Section>

      {plan.options.length > 0 ? (
        <Section title="Options compared">
          {plan.options.map((option) => (
            <View key={option.name} style={local.leg}>
              <Text style={local.legTitle}>
                {option.name}
                {option.recommended ? <Text style={{ color: colors.brand }}> · Suggested</Text> : null}
              </Text>
              <Text style={[ui.body, { flex: 0 }]}>{option.tradeoff}</Text>
            </View>
          ))}
        </Section>
      ) : null}

      {plan.transport && plan.transport.length > 0 ? (
        <Section title="Getting around: transport options" tone="ocean">
          {plan.transport.map((option) => (
            <View key={option.mode} style={local.leg}>
              <Text style={local.legTitle}>{option.mode}</Text>
              <Text style={[ui.body, { flex: 0 }]}>Best for: {option.bestFor}</Text>
              <Text style={ui.muted}>
                {option.note} {option.estimate}
              </Text>
            </View>
          ))}
        </Section>
      ) : null}

      {plan.attractions && plan.attractions.length > 0 ? (
        <Section title="Local attractions" tone="forest">
          {plan.attractions.map((place) => (
            <View key={place.name} style={local.leg}>
              <Text style={local.legTitle}>{place.name}</Text>
              <Text style={[ui.body, { flex: 0 }]}>{place.why}</Text>
              <Text style={ui.muted}>
                Time: {place.timeNeeded} · Cost: {place.cost}
              </Text>
              {place.kidsNote ? <Text style={ui.muted}>With children: {place.kidsNote}</Text> : null}
            </View>
          ))}
        </Section>
      ) : null}

      {plan.kids && (plan.kids.activities.length > 0 || plan.kids.tips.length > 0) ? (
        <Section title="Travelling with children" tone="berry">
          {plan.kids.suitability ? <Text style={[ui.body, { flex: 0, marginBottom: 8 }]}>{plan.kids.suitability}</Text> : null}
          {plan.kids.activities.length > 0 ? <Text style={local.legTitle}>Good options for children</Text> : null}
          {plan.kids.activities.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
          {plan.kids.tips.length > 0 ? <Text style={[local.legTitle, { marginTop: 8 }]}>Keep in mind</Text> : null}
          {plan.kids.tips.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </Section>
      ) : null}

      <Section title="Day-by-day schedule" tone="amber">
        {plan.itinerary.map((day) => (
          <View key={day.day} style={local.leg}>
            <Text style={local.legTitle}>
              Day {day.day}: {day.title}
            </Text>
            {(day.schedule ?? []).map((slot, index) => (
              <View key={`${index}-${slot.time}`} style={local.slot}>
                <Text style={local.slotTime}>{slot.time}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[ui.body, { flex: 0 }]}>{slot.activity}</Text>
                  {slot.transport ? <Text style={ui.muted}>Getting there: {slot.transport}</Text> : null}
                </View>
              </View>
            ))}
            {day.schedule ? null : (day.activities ?? []).map((activity) => <Bullet key={activity}>{activity}</Bullet>)}
          </View>
        ))}
      </Section>

      <Section title="Where to stay" tone="violet">
        {plan.stay.map((stay) => (
          <View key={`${stay.area}-${stay.type}`} style={local.leg}>
            <Text style={local.legTitle}>
              {stay.area} · {stay.type}
            </Text>
            <Text style={[ui.body, { flex: 0 }]}>About ${stay.pricePerNightUSD} a night (estimate)</Text>
            <Text style={ui.muted}>{stay.why}</Text>
          </View>
        ))}
      </Section>

      <Section title="Budget estimate (USD)" tone="forest">
        {plan.budget.map((line) => (
          <View key={line.item} style={local.budgetRow}>
            <Text style={ui.body}>{line.item}</Text>
            <Text style={local.budgetValue}>{line.estimateUSD}</Text>
          </View>
        ))}
      </Section>

      <Section title="Needs verification">
        {plan.needsVerification.map((item) => (
          <Bullet key={item}>{item}</Bullet>
        ))}
        {plan.cautions
          .filter((c) => !plan.needsVerification.includes(c))
          .map((c) => (
            <Bullet key={c}>{c}</Bullet>
          ))}
        {plan.officialSite ? (
          <View style={{ marginTop: 8 }}>
            <ExternalLink label={plan.officialSite.label} url={plan.officialSite.url} />
          </View>
        ) : null}
      </Section>

      <Section title="Your checks before deciding">
        <Text style={[ui.muted, { marginBottom: 8 }]}>
          Only you can do these. Tick each one once you have actually checked it. The app never books or pays for anything.
        </Text>
        {plan.checks.map((check) => {
          const done = trip.checked.includes(check.id);
          return (
            <Pressable
              key={check.id}
              onPress={() => onToggle(check.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: done }}
              style={local.check}
            >
              <View style={[local.box, done && local.boxDone]}>{done ? <Text style={local.tick}>✓</Text> : null}</View>
              <View style={{ flex: 1 }}>
                <Text style={[ui.body, { flex: 0 }]}>{check.label}</Text>
                <Text style={ui.muted}>{check.hint}</Text>
              </View>
            </Pressable>
          );
        })}
      </Section>

      {decided ? (
        <Notice kind="info">
          You marked this trip as decided on {trip.decidedAt?.slice(0, 10)}. Untick any check to move it back to draft.
        </Notice>
      ) : (
        <Button
          label={ready ? "I have checked everything — mark as decided" : `Complete all ${plan.checks.length} checks to decide`}
          onPress={onDecide}
          disabled={!ready}
        />
      )}
      <Button label="Delete this trip" onPress={onDelete} kind="danger" style={{ marginTop: 12, marginBottom: 24 }} />
    </ScrollView>
  );
}

const local = StyleSheet.create({
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  leg: { marginBottom: 12 },
  legTitle: { fontSize: 15, fontWeight: "700", color: colors.ink, marginBottom: 2 },
  slot: { flexDirection: "row", gap: 10, marginBottom: 6 },
  slotTime: { width: 92, fontSize: 13, fontWeight: "700", color: colors.brand, marginTop: 2 },
  budgetRow: { flexDirection: "row", marginBottom: 6, gap: 12 },
  budgetValue: { fontSize: 15, fontWeight: "700", color: colors.ink, textAlign: "right", maxWidth: "45%" },
  check: { flexDirection: "row", paddingVertical: 10, borderTopWidth: 1, borderTopColor: colors.line, gap: 12 },
  box: {
    width: 26,
    height: 26,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  boxDone: { backgroundColor: colors.brand },
  tick: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
});
