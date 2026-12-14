import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { fetchWorkVisas, type ItJobCountry, type WorkRoute, type WorkVisaGuide } from "../api";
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

type View_ = "it" | "online" | "quick" | "guides";
const views: { key: View_; label: string }[] = [
  { key: "it", label: "Top 5 for IT jobs" },
  { key: "online", label: "Apply online" },
  { key: "quick", label: "Quick visas" },
  { key: "guides", label: "Country guides" },
];

function OfferBadge({ jobOffer }: { jobOffer: WorkRoute["jobOffer"] }) {
  const badge = offerLabel[jobOffer];
  return (
    <View style={[local.badge, { backgroundColor: badge.bg }]}>
      <Text style={{ color: badge.fg, fontWeight: "700", fontSize: 12 }}>{badge.text}</Text>
    </View>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item) => (
        <Bullet key={item}>{item}</Bullet>
      ))}
    </>
  );
}

function ItCountryCard({ place, rank }: { place: ItJobCountry; rank: number }) {
  return (
    <Section title={`${rank}. ${place.country}`} tone="ocean">
      <Text style={[ui.body, { flex: 0, marginBottom: 10 }]}>{place.whyHere}</Text>

      <Text style={local.routeTitle}>Main route: {place.mainRoute.name}</Text>
      <OfferBadge jobOffer={place.mainRoute.jobOffer} />
      <Points items={place.mainRoute.points} />
      {place.mainRoute.cost ? <Text style={[ui.body, { flex: 0, marginTop: 6 }]}>Cost: {place.mainRoute.cost}</Text> : null}
      <ExternalLink label="Official page" url={place.mainRoute.sourceUrl} />

      {place.noOfferRoute ? (
        <View style={local.block}>
          <Text style={local.routeTitle}>Without a job offer: {place.noOfferRoute.name}</Text>
          <Points items={place.noOfferRoute.points} />
          <ExternalLink label="Official page" url={place.noOfferRoute.sourceUrl} />
        </View>
      ) : null}

      <View style={local.block}>
        <Text style={local.routeTitle}>Apply online</Text>
        <Points items={place.online.points} />
        <ExternalLink label={place.online.portalLabel} url={place.online.portalUrl} />
      </View>

      <View style={local.block}>
        <Text style={local.routeTitle}>Quick visa{place.quick ? `: ${place.quick.name}` : ""}</Text>
        {place.quick ? (
          <>
            <Text style={local.fast}>{place.quick.time}</Text>
            <Points items={place.quick.points} />
            <ExternalLink label="Official page" url={place.quick.sourceUrl} />
          </>
        ) : (
          <Text style={ui.muted}>No faster service was confirmed on an official page.</Text>
        )}
      </View>

      {place.notConfirmed.length > 0 ? (
        <View style={local.block}>
          <Text style={local.routeTitle}>Not confirmed — check yourself</Text>
          <Points items={place.notConfirmed} />
        </View>
      ) : null}

      <View style={local.block}>
        <Text style={ui.muted}>Sources ({place.authority}):</Text>
        {place.sources.map((source) => (
          <ExternalLink key={source.url} label={source.label} url={source.url} />
        ))}
      </View>
    </Section>
  );
}

export function WorkVisas() {
  const [view, setView] = useState<View_>("it");
  const [itCountries, setItCountries] = useState<ItJobCountry[]>([]);
  const [itCheckedOn, setItCheckedOn] = useState("");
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
        setItCountries(data.itCountries ?? []);
        setItCheckedOn(data.itCheckedOn ?? data.checkedOn);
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
        subtitle="The top five countries for IT jobs, where you can apply online, the quickest visas, and full country guides. Taken from each government's own pages."
      />

      <View style={local.chips}>
        {views.map((v) => (
          <Chip key={v.key} label={v.label} active={view === v.key} onPress={() => setView(v.key)} />
        ))}
      </View>

      {loading ? <ActivityIndicator color={colors.brand} style={{ marginVertical: 24 }} /> : null}
      {error ? (
        <View>
          <Notice kind="danger">{error}</Notice>
          <Button label="Try again" onPress={load} kind="secondary" />
        </View>
      ) : null}

      {view !== "guides" && itCountries.length > 0 ? (
        <View>
          <Notice>
            General information, not legal advice. Taken from each government's own pages on {itCheckedOn}. Rules, fees and
            processing times change, and what applies depends on your passport, qualifications and employer. Confirm on the
            official page before you apply or pay anyone.
          </Notice>

          {view === "it" ? (
            <View>
              <Text style={[ui.muted, { marginBottom: 12 }]}>
                Our pick of five countries with visa routes aimed at technology workers. It is not an official ranking and the
                order is alphabetical.
              </Text>
              {itCountries.map((place, index) => (
                <ItCountryCard key={place.id} place={place} rank={index + 1} />
              ))}
            </View>
          ) : null}

          {view === "online" ? (
            <View>
              <Text style={[ui.muted, { marginBottom: 12 }]}>
                Where the application and documents are submitted online, and the official portal for each country. Use only
                these government sites; look-alike agent sites charge extra.
              </Text>
              {itCountries.map((place) => (
                <Section key={place.id} title={place.country} tone="forest">
                  <Points items={place.online.points} />
                  <ExternalLink label={place.online.portalLabel} url={place.online.portalUrl} />
                </Section>
              ))}
            </View>
          ) : null}

          {view === "quick" ? (
            <View>
              <Text style={[ui.muted, { marginBottom: 12 }]}>
                Faster services each government publishes. The times are targets or typical figures, not guarantees, and most
                depend on your employer.
              </Text>
              {itCountries.map((place) => (
                <Section key={place.id} title={place.quick ? `${place.country}: ${place.quick.name}` : place.country} tone="sunset">
                  {place.quick ? (
                    <>
                      <Text style={local.fast}>{place.quick.time}</Text>
                      <Points items={place.quick.points} />
                      <ExternalLink label="Official page" url={place.quick.sourceUrl} />
                    </>
                  ) : (
                    <Text style={ui.muted}>No faster service was confirmed on an official page.</Text>
                  )}
                </Section>
              ))}
            </View>
          ) : null}
        </View>
      ) : null}

      {view === "guides" ? (
        <View style={local.chips}>
          {guides.map((g) => (
            <Chip key={g.id} label={g.country} active={g.id === selectedId} onPress={() => setSelectedId(g.id)} />
          ))}
        </View>
      ) : null}

      {view === "guides" && guide ? (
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
  block: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.line },
  fast: { fontSize: 16, fontWeight: "800", color: colors.accent, marginBottom: 6 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginBottom: 8 },
});
