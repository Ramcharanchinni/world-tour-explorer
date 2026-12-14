import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { fetchWorkVisas, type WorkRoute, type WorkVisaGuide } from "../api";
import { Banner, Bullet, Button, Chip, ExternalLink, Notice, Section, colors, styles as ui } from "../ui";

const offerLabel: Record<WorkRoute["jobOffer"], { text: string; bg: string; fg: string }> = {
  required: { text: "Job offer needed first", bg: colors.warnSoft, fg: colors.warn },
  "not-required": { text: "No job offer needed", bg: colors.brandSoft, fg: colors.brand },
  depends: { text: "Job offer: depends", bg: colors.line, fg: colors.ink },
};

function Route({ route }: { route: WorkRoute }) {
  const badge = offerLabel[route.jobOffer];
  return (
    <View style={local.route}>
      <Text style={local.routeTitle}>{route.name}</Text>
      <View style={[local.badge, { backgroundColor: badge.bg }]}>
        <Text style={{ color: badge.fg, fontWeight: "700", fontSize: 12 }}>{badge.text}</Text>
      </View>
      <Text style={[ui.body, { flex: 0, marginBottom: 6 }]}>{route.whoFor}</Text>
      {route.points.map((point) => (
        <Bullet key={point}>{point}</Bullet>
      ))}
      {route.cost ? <Text style={[ui.body, { flex: 0, marginTop: 6 }]}>Cost: {route.cost}</Text> : null}
      {route.processing ? <Text style={[ui.body, { flex: 0 }]}>Processing: {route.processing}</Text> : null}
      <ExternalLink label="Official page" url={route.sourceUrl} />
    </View>
  );
}

export function WorkVisas() {
  const [guides, setGuides] = useState<WorkVisaGuide[]>([]);
  const [checkedOn, setCheckedOn] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function load() {
    setLoading(true);
    setError(null);
    fetchWorkVisas()
      .then((data) => {
        setGuides(data.guides);
        setCheckedOn(data.checkedOn);
        setSelectedId((current) => current ?? data.guides[0]?.id ?? null);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load the guides."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const guide = guides.find((g) => g.id === selectedId) ?? null;

  return (
    <ScrollView style={ui.screen} contentContainerStyle={ui.content}>
      <Banner
        tone="ocean"
        stops={["#0C7C6E", "#0B63CE"]}
        title="Work visas for job seekers"
        subtitle="How to get permission to work in another country, taken from each government's own pages."
      />

      <View style={local.chips}>
        {guides.map((g) => (
          <Chip key={g.id} label={g.country} active={g.id === selectedId} onPress={() => setSelectedId(g.id)} />
        ))}
      </View>

      {loading ? <ActivityIndicator color={colors.brand} style={{ marginVertical: 24 }} /> : null}
      {error ? (
        <View>
          <Notice kind="danger">{error}</Notice>
          <Button label="Try again" onPress={load} kind="secondary" />
        </View>
      ) : null}

      {guide ? (
        <View>
          <Notice>
            General information, not legal advice. Checked against official pages on {checkedOn}. Rules and fees change, and the
            answer depends on your passport, occupation and age — confirm everything with {guide.authority} before you apply or
            pay anyone.
          </Notice>

          <Section title={`Can I go to ${guide.country} to look for a job?`}>
            <Text style={[ui.body, { flex: 0 }]}>{guide.jobSeekerAnswer}</Text>
          </Section>

          <Section title="Your routes">
            {guide.routes.map((route) => (
              <Route key={route.name} route={route} />
            ))}
          </Section>

          <Section title="Steps">
            {guide.steps.map((step, index) => (
              <View key={step} style={ui.bulletRow}>
                <Text style={[ui.bulletDot, { width: 22 }]}>{index + 1}.</Text>
                <Text style={ui.body}>{step}</Text>
              </View>
            ))}
          </Section>

          <Section title="Avoid scams">
            {guide.warnings.map((warning) => (
              <Bullet key={warning}>{warning}</Bullet>
            ))}
          </Section>

          <Section title="Not confirmed — check yourself">
            {guide.notConfirmed.map((item) => (
              <Bullet key={item}>{item}</Bullet>
            ))}
          </Section>

          <Section title="Official sources">
            {guide.sources.map((source) => (
              <ExternalLink key={source.url} label={source.label} url={source.url} />
            ))}
          </Section>
        </View>
      ) : null}
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const local = StyleSheet.create({
  chips: { flexDirection: "row", flexWrap: "wrap", marginBottom: 4 },
  route: { paddingBottom: 12, marginBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.line },
  routeTitle: { fontSize: 16, fontWeight: "700", color: colors.ink, marginBottom: 6 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginBottom: 8 },
});
