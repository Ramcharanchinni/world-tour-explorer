import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { fetchWorkVisas, type ItJobCountry, type JobSearchVisit, type WorkRoute, type WorkVisaGuide } from "../api";
import { Banner, Bullet, Button, Chip, ExternalLink, Notice, Section, Tabs, colors, styles as ui } from "../ui";

const offerLabel: Record<WorkRoute["jobOffer"], { text: string; bg: string; fg: string }> = {
  required: { text: "Job offer needed first", bg: colors.warnSoft, fg: colors.warn },
  "not-required": { text: "No job offer needed", bg: colors.brandSoft, fg: colors.brand },
  depends: { text: "Job offer: depends", bg: colors.line, fg: colors.ink },
};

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

function Route({ route }: { route: WorkRoute }) {
  return (
    <View style={local.route}>
      <Text style={local.routeTitle}>{route.name}</Text>
      <OfferBadge jobOffer={route.jobOffer} />
      <Text style={[ui.body, { flex: 0, marginBottom: 6 }]}>{route.whoFor}</Text>
      <Points items={route.points} />
      {route.cost ? <Text style={[ui.body, { flex: 0, marginTop: 6 }]}>Cost: {route.cost}</Text> : null}
      {route.processing ? <Text style={[ui.body, { flex: 0 }]}>Processing: {route.processing}</Text> : null}
      <ExternalLink label="Official page" url={route.sourceUrl} />
    </View>
  );
}

function OnlinePanel({ place }: { place: ItJobCountry }) {
  return (
    <Section title={`Apply online: ${place.country}`} tone="forest">
      <Points items={place.online.points} />
      <ExternalLink label={place.online.portalLabel} url={place.online.portalUrl} />
    </Section>
  );
}

function QuickPanel({ place }: { place: ItJobCountry }) {
  return (
    <Section title={place.quick ? `Quick visa: ${place.quick.name}` : `Quick visa: ${place.country}`} tone="sunset">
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
  );
}

function CheckPanel({ notConfirmed, sources, authority }: { notConfirmed: string[]; sources: { label: string; url: string }[]; authority: string }) {
  return (
    <>
      {notConfirmed.length > 0 ? (
        <Section title="Not confirmed — check yourself" tone="amber">
          <Points items={notConfirmed} />
        </Section>
      ) : null}
      <Section title="Official sources">
        <Text style={[ui.muted, { marginBottom: 4 }]}>From {authority}:</Text>
        {sources.map((source) => (
          <ExternalLink key={source.url} label={source.label} url={source.url} />
        ))}
      </Section>
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <Text style={[ui.body, { flex: 0, marginBottom: 4 }]}>
      <Text style={{ fontWeight: "700" }}>{label}: </Text>
      {value}
    </Text>
  );
}

function JobSearchPanel({ visit }: { visit: JobSearchVisit }) {
  return (
    <>
      {visit.unavailable ? <Notice kind="danger">{visit.unavailable}</Notice> : null}
      <Section title={visit.name} tone="berry">
        {visit.unavailable ? null : <OfferBadge jobOffer="not-required" />}
        <Fact label="Stay" value={visit.stay} />
        {visit.decision ? <Fact label="Decision" value={visit.decision} /> : null}
        {visit.cost ? <Fact label="Cost" value={visit.cost} /> : null}
        <Fact label="Working while you search" value={visit.canWork} />
        <Text style={[local.routeTitle, { marginTop: 8 }]}>Who qualifies</Text>
        <Points items={visit.whoQualifies} />
        <Text style={[local.routeTitle, { marginTop: 8 }]}>What the process involves</Text>
        <Points items={visit.process} />
        <ExternalLink label="Official page" url={visit.sourceUrl} />
      </Section>
      {visit.notConfirmed.length > 0 ? (
        <Section title="Not confirmed — check yourself" tone="amber">
          <Points items={visit.notConfirmed} />
        </Section>
      ) : null}
    </>
  );
}

type ItPart = "main" | "no-offer" | "online" | "quick" | "check";

/** One of the IT picks, shown a tab at a time. */
function ItCountry({ place }: { place: ItJobCountry }) {
  const [part, setPart] = useState<ItPart>("main");
  const parts: { key: ItPart; label: string }[] = [
    { key: "main", label: "Main route" },
    ...(place.noOfferRoute ? [{ key: "no-offer" as const, label: "No job offer" }] : []),
    { key: "online", label: "Apply online" },
    { key: "quick", label: "Quick visa" },
    { key: "check", label: "Check and sources" },
  ];
  // A country without a no-offer route cannot stay on that tab.
  const shown = parts.some((p) => p.key === part) ? part : "main";

  return (
    <View>
      <Text style={[ui.body, { flex: 0, marginBottom: 10 }]}>{place.whyHere}</Text>
      <Tabs tabs={parts} selected={shown} onSelect={setPart} small />
      {shown === "main" ? (
        <Section title={place.mainRoute.name} tone="ocean">
          <OfferBadge jobOffer={place.mainRoute.jobOffer} />
          <Points items={place.mainRoute.points} />
          {place.mainRoute.cost ? <Text style={[ui.body, { flex: 0, marginTop: 6 }]}>Cost: {place.mainRoute.cost}</Text> : null}
          <ExternalLink label="Official page" url={place.mainRoute.sourceUrl} />
        </Section>
      ) : null}
      {shown === "no-offer" && place.noOfferRoute ? (
        <Section title={place.noOfferRoute.name} tone="violet">
          <OfferBadge jobOffer="not-required" />
          <Points items={place.noOfferRoute.points} />
          <ExternalLink label="Official page" url={place.noOfferRoute.sourceUrl} />
        </Section>
      ) : null}
      {shown === "online" ? <OnlinePanel place={place} /> : null}
      {shown === "quick" ? <QuickPanel place={place} /> : null}
      {shown === "check" ? <CheckPanel notConfirmed={place.notConfirmed} sources={place.sources} authority={place.authority} /> : null}
    </View>
  );
}

type GuidePart = "overview" | "routes" | "steps" | "scams" | "check";
const guideParts: { key: GuidePart; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "routes", label: "Routes" },
  { key: "steps", label: "Steps" },
  { key: "scams", label: "Avoid scams" },
  { key: "check", label: "Check and sources" },
];

function Guide({ guide }: { guide: WorkVisaGuide }) {
  const [part, setPart] = useState<GuidePart>("overview");
  return (
    <View>
      <Tabs tabs={guideParts} selected={part} onSelect={setPart} small />
      {part === "overview" ? (
        <Section title={`Can I go to ${guide.country} to look for a job?`} tone="ocean">
          <Text style={[ui.body, { flex: 0 }]}>{guide.jobSeekerAnswer}</Text>
        </Section>
      ) : null}
      {part === "routes" ? (
        <Section title="Your routes" tone="violet">
          {guide.routes.map((route) => (
            <Route key={route.name} route={route} />
          ))}
        </Section>
      ) : null}
      {part === "steps" ? (
        <Section title="Steps" tone="forest">
          {guide.steps.map((step, index) => (
            <View key={step} style={ui.bulletRow}>
              <Text style={[ui.bulletDot, { width: 22 }]}>{index + 1}.</Text>
              <Text style={ui.body}>{step}</Text>
            </View>
          ))}
        </Section>
      ) : null}
      {part === "scams" ? (
        <Section title="Avoid scams" tone="sunset">
          <Points items={guide.warnings} />
        </Section>
      ) : null}
      {part === "check" ? <CheckPanel notConfirmed={guide.notConfirmed} sources={guide.sources} authority={guide.authority} /> : null}
    </View>
  );
}

type Page = "it" | "search" | "online" | "quick" | "guides";
const pages: { key: Page; label: string }[] = [
  { key: "it", label: "IT jobs" },
  { key: "search", label: "Job search" },
  { key: "online", label: "Online" },
  { key: "quick", label: "Quick visas" },
  { key: "guides", label: "Guides" },
];

const intro: Record<Page, string> = {
  it: "Our pick of places with visa routes aimed at technology workers. It is not an official ranking; they are listed alphabetically.",
  search:
    "Places with an official way to visit and look for a job before you have an offer, lightest process first. An ordinary tourist visa is not one of them: working on a visit visa is against the rules almost everywhere.",
  online: "Where the application and documents are submitted online, with the official portal. Use only government sites; look-alike agent sites charge extra.",
  quick: "The fastest service each government publishes. Times are targets or typical figures, not guarantees, and most depend on your employer.",
  guides: "The full picture for one country: whether you can go to look for a job, every route, the steps and the scams to avoid.",
};

export function WorkVisas() {
  const [page, setPage] = useState<Page>("it");
  const [places, setPlaces] = useState<ItJobCountry[]>([]);
  const [itCheckedOn, setItCheckedOn] = useState("");
  const [visits, setVisits] = useState<JobSearchVisit[]>([]);
  const [guides, setGuides] = useState<WorkVisaGuide[]>([]);
  const [checkedOn, setCheckedOn] = useState("");
  // One selected country, kept while switching tabs wherever that tab has it.
  const [countryId, setCountryId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function load() {
    setLoading(true);
    setError(null);
    fetchWorkVisas()
      .then((data) => {
        setGuides(data.guides);
        setCheckedOn(data.checkedOn);
        setPlaces([...(data.itCountries ?? [])].sort((a, b) => a.country.localeCompare(b.country)));
        setItCheckedOn(data.itCheckedOn ?? data.checkedOn);
        setVisits(data.jobSearchVisits ?? []);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load the guides."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const itPick = places.filter((p) => p.itPick !== false);
  const options: { id: string; country: string }[] = page === "it" ? itPick : page === "search" ? visits : page === "guides" ? guides : places;
  const selectedId = options.some((o) => o.id === countryId) ? countryId : (options[0]?.id ?? null);
  const place = places.find((p) => p.id === selectedId) ?? null;
  const guide = guides.find((g) => g.id === selectedId) ?? null;
  const visit = visits.find((v) => v.id === selectedId) ?? null;
  const authority =
    page === "guides" ? guide?.authority : page === "search" ? (visit ? `the government of ${visit.country}` : undefined) : place?.authority;

  return (
    <ScrollView style={ui.screen} contentContainerStyle={ui.content}>
      <Banner
        tone="ocean"
        stops={["#0C7C6E", "#0B63CE"]}
        title="Work visas for job seekers"
        subtitle="Top places for IT jobs, where you can visit to look for work, online applications, the quickest visas, and full country guides. Taken from each government's own pages."
      />

      <Tabs tabs={pages} selected={page} onSelect={setPage} />
      <Text style={[ui.muted, { marginBottom: 10 }]}>{intro[page]}</Text>

      <View style={local.chips}>
        {options.map((o) => (
          <Chip key={o.id} label={o.country} active={o.id === selectedId} onPress={() => setCountryId(o.id)} />
        ))}
      </View>

      {loading ? <ActivityIndicator color={colors.brand} style={{ marginVertical: 24 }} /> : null}
      {error ? (
        <View>
          <Notice kind="danger">{error}</Notice>
          <Button label="Try again" onPress={load} kind="secondary" />
        </View>
      ) : null}

      {page === "it" && place ? <ItCountry key={place.id} place={place} /> : null}
      {page === "search" && visit ? <JobSearchPanel visit={visit} /> : null}
      {page === "online" && place ? <OnlinePanel place={place} /> : null}
      {page === "quick" && place ? <QuickPanel place={place} /> : null}
      {page === "guides" && guide ? <Guide key={guide.id} guide={guide} /> : null}

      {authority ? (
        <Notice>
          General information, not legal advice. Checked against official pages on {page === "guides" ? checkedOn : itCheckedOn}.
          Rules, fees and processing times change, and the answer depends on your passport, occupation and age. Confirm everything
          with {authority} before you apply or pay anyone.
        </Notice>
      ) : null}
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const local = StyleSheet.create({
  chips: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  route: { paddingBottom: 12, marginBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.line },
  routeTitle: { fontSize: 16, fontWeight: "700", color: colors.ink, marginBottom: 6 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, marginBottom: 8 },
  fast: { fontSize: 16, fontWeight: "800", color: colors.accent, marginBottom: 6 },
});
