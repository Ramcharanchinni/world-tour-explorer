import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View, useWindowDimensions } from "react-native";
import type { Category, Destination } from "../api";
import { Button, Chip, Notice, categoryLabel, colors, placeholderTint, styles as ui, usd, useWikiPhoto } from "../ui";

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
        <Text style={ui.muted}>
          {destination.country} · {destination.categories.map((c) => categoryLabel[c]).join(", ")}
        </Text>
        <Text style={[ui.body, { flex: 0, marginTop: 6 }]} numberOfLines={3}>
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
}: {
  destinations: Destination[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onOpen: (destination: Destination) => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [cheapFirst, setCheapFirst] = useState(false);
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
          <Text style={ui.h1}>Explore the world</Text>
          <Text style={[ui.muted, { marginTop: 4, marginBottom: 12 }]}>
            Beautiful places, affordable stays and how to get there.
          </Text>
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
  price: { marginTop: 8, fontSize: 14, fontWeight: "600", color: colors.brand },
  placeholder: { width: "100%", alignItems: "center", justifyContent: "center", padding: 16 },
  placeholderText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700", textAlign: "center" },
});
