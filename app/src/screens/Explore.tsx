import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View, useWindowDimensions } from "react-native";
import type { Category, Destination, TravelDocuments } from "../api";
import { Banner, Bullet, Button, Chip, Notice, Section, Tag, categoryLabel, colors, placeholderTint, styles as ui, usd, useWikiPhoto } from "../ui";

type Filter = "all" | Category;
const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "nature", label: "Nature" },
  { key: "waterfall", label: "Waterfalls" },
  { key: "historic", label: "Historic" },
];

export function DestinationPhoto({ destination, height }: { destination: Destination; height: number }) {
  const photo = useWikiPhoto(destination.wikiTitle);
  const [failed, setFailed] = useState(false);
  if (!photo || failed) {
    return (
      <View style={[local.placeholder, { height, backgroundColor: placeholderTint(destination.categories[0]) }]}>
        <Text style={local.placeholderText}>{destination.name}</Text>
      </View>
    );
  }
  return (
    <Image
      source={{ uri: photo }}
      onError={() => setFailed(true)}
      style={{ width: "100%", height }}
      resizeMode="cover"
      accessibilityLabel={`Photo of ${destination.name}`}
    />
  );
}

function Card({ destination, onOpen }: { destination: Destination; onOpen: () => void }) {
  return (
    <Pressable onPress={onOpen} accessibilityRole="button" style={local.card}>
      <DestinationPhoto destination={destination} height={160} />
      <View style={local.cardBody}>
        <Text style={local.cardTitle}>{destination.name}</Text>
        <Text style={ui.muted}>{destination.country}</Text>
        <View style={local.tags}>
          {destination.categories.map((c) => (
            <Tag key={c} label={categoryLabel[c]} color={placeholderTint(c)} />
          ))}
        </View>
        <Text style={[ui.body, { flex: 0, marginTop: 8 }]} numberOfLines={3}>
          {destination.summary}
        </Text>
        <Text style={local.price}>Stays from about {usd(destination.stay.budgetPerNightUSD)} a night</Text>
      </View>
    </Pressable>
  );
}

export function Explore({
  destinations,
  loading,
  error,
  onRetry,
  onOpen,
  onFindAnywhere,
  documents,
}: {
  destinations: Destination[];
  onFindAnywhere: () => void;
  documents: TravelDocuments | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onOpen: (destination: Destination) => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [cheapFirst, setCheapFirst] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = destinations.filter(
      (d) =>
        (filter === "all" || d.categories.includes(filter)) &&
        (!needle || `${d.name} ${d.country} ${d.region}`.toLowerCase().includes(needle)),
    );
    return cheapFirst ? [...list].sort((a, b) => a.dailyBudgetUSD[0] - b.dailyBudgetUSD[0]) : list;
  }, [destinations, filter, query, cheapFirst]);

  return (
    <FlatList
      key={columns}
      style={ui.screen}
      contentContainerStyle={ui.content}
      data={visible}
      numColumns={columns}
      keyExtractor={(item) => item.id}
      columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View>
          <Banner
            title="Where will you go next?"
            subtitle="Explore any destination in the world, compare the best ways and fares to reach it, and find the documents you need to fly."
            stops={["#0B63CE", "#5B3FD1", "#B0246E", "#C8451B"]}
          >
            <View style={local.heroActions}>
              <Pressable onPress={onFindAnywhere} accessibilityRole="button" style={[local.heroButton, { backgroundColor: colors.sun }]}>
                <Text style={local.heroButtonText}>✈️  Explore any destination</Text>
              </Pressable>
              <Pressable
                onPress={() => setShowDocuments((v) => !v)}
                accessibilityRole="button"
                accessibilityState={{ expanded: showDocuments }}
                style={[local.heroButton, { backgroundColor: "#FFFFFF" }]}
              >
                <Text style={local.heroButtonText}>📄  Documents to fly</Text>
              </Pressable>
            </View>
          </Banner>
          {showDocuments ? (
            <Section title="Documents to carry when you fly abroad" tone="sunset">
              {documents ? (
                <>
                  {documents.everyone.map((item) => (
                    <Bullet key={item}>{item}</Bullet>
                  ))}
                  <Text style={[local.subheading, { marginTop: 10 }]}>Travelling with children</Text>
                  {documents.children.map((item) => (
                    <Bullet key={item}>{item}</Bullet>
                  ))}
                </>
              ) : (
                <Text style={ui.muted}>The list is still loading.</Text>
              )}
              <Text style={[ui.muted, { marginTop: 10 }]}>
                Visa rules depend on your passport. Open a place below to see how entry works there, or draft a plan with your
                passport country for a tailored list. Always confirm on the country's official immigration site.
              </Text>
            </Section>
          ) : null}
          <Text style={local.heading}>Beautiful places to start with</Text>
          <TextInput
            style={ui.input}
            placeholder="Search a place or country"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            accessibilityLabel="Search destinations"
          />
          <View style={local.filters}>
            {filters.map((f) => (
              <Chip key={f.key} label={f.label} active={filter === f.key} onPress={() => setFilter(f.key)} />
            ))}
            <Chip label="Cheapest first" active={cheapFirst} onPress={() => setCheapFirst((v) => !v)} />
          </View>
          {error ? (
            <View>
              <Notice kind="danger">{error}</Notice>
              <Button label="Try again" onPress={onRetry} kind="secondary" style={{ marginBottom: 12 }} />
            </View>
          ) : null}
          {loading ? <ActivityIndicator color={colors.brand} style={{ marginVertical: 24 }} /> : null}
        </View>
      }
      ListEmptyComponent={
        !loading && !error ? <Text style={[ui.muted, { marginTop: 16 }]}>No places match. Try a different search or filter.</Text> : undefined
      }
      renderItem={({ item }) => (
        <View style={{ flex: 1 / columns }}>
          <Card destination={item} onOpen={() => onOpen(item)} />
        </View>
      )}
    />
  );
}

const local = StyleSheet.create({
  heroActions: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 14 },
  heroButton: { borderRadius: 999, paddingVertical: 11, paddingHorizontal: 18 },
  heroButtonText: { color: colors.ink, fontSize: 15, fontWeight: "700" },
  heading: { fontSize: 19, fontWeight: "800", color: colors.ink, marginBottom: 10 },
  subheading: { fontSize: 15, fontWeight: "700", color: colors.ink, marginBottom: 2 },
  tags: { flexDirection: "row", flexWrap: "wrap" },
  filters: { flexDirection: "row", flexWrap: "wrap", marginTop: 12, marginBottom: 4 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.line,
  },
  cardBody: { padding: 14 },
  cardTitle: { fontSize: 18, fontWeight: "700", color: colors.ink, marginBottom: 2 },
  price: { marginTop: 8, fontSize: 14, fontWeight: "700", color: colors.accent },
  placeholder: { width: "100%", alignItems: "center", justifyContent: "center", padding: 16 },
  placeholderText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700", textAlign: "center" },
});
