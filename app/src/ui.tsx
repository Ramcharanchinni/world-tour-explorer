import { useEffect, useState } from "react";
import { Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import type { Category } from "./api";

export const colors = {
  bg: "#F1F6FF",
  card: "#FFFFFF",
  ink: "#10223D",
  muted: "#52627A",
  line: "#D5E1F3",
  brand: "#0B63CE",
  brandSoft: "#E2EDFF",
  accent: "#C8451B",
  accentSoft: "#FFE9DF",
  sun: "#FFC83D",
  warn: "#8A5A00",
  warnSoft: "#FFF1CC",
  danger: "#A12B2B",
  dangerSoft: "#FBE6E6",
};

/**
 * Colour themes for banners and section accents. Each pair is dark enough for
 * white text; the first colour is also the solid fallback on phones, where
 * gradients are not drawn.
 */
export const tones = {
  ocean: ["#0B63CE", "#0E86B8"],
  sunset: ["#A62B4A", "#C8451B"],
  forest: ["#12754A", "#0C7C6E"],
  violet: ["#5B3FD1", "#8A3FC4"],
  berry: ["#B0246E", "#7A3FC4"],
  amber: ["#9A5B00", "#B4580F"],
} as const;
export type Tone = keyof typeof tones;

function gradient(stops: readonly string[]): ViewStyle {
  if (Platform.OS !== "web") return { backgroundColor: stops[0] };
  // react-native-web passes this straight through to CSS.
  return { backgroundColor: stops[0], backgroundImage: `linear-gradient(120deg, ${stops.join(", ")})` } as ViewStyle;
}

/** The coloured heading block at the top of each page. */
export function Banner({
  title,
  subtitle,
  tone = "ocean",
  stops,
  children,
}: {
  title: string;
  subtitle?: string;
  tone?: Tone;
  stops?: readonly string[];
  children?: React.ReactNode;
}) {
  return (
    <View style={[styles.banner, gradient(stops ?? tones[tone])]}>
      <Text style={styles.bannerTitle} accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? <Text style={styles.bannerSubtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

export const categoryLabel: Record<Category, string> = {
  nature: "Nature",
  waterfall: "Waterfalls",
  historic: "Historic",
};

const categoryTint: Record<Category, string> = {
  nature: "#1B7F47",
  waterfall: "#0B6FAE",
  historic: "#A8500F",
};

/** A small coloured label, for example a category on a card. */
export function Tag({ label, color }: { label: string; color: string }) {
  return (
    <View style={[styles.tag, { backgroundColor: color }]}>
      <Text style={styles.tagText}>{label}</Text>
    </View>
  );
}

export function placeholderTint(category: Category): string {
  return categoryTint[category];
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      style={[styles.chip, active && styles.chipActive]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function Button({
  label,
  onPress,
  disabled,
  kind = "primary",
  style,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  kind?: "primary" | "secondary" | "danger";
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={[
        styles.button,
        kind === "secondary" && styles.buttonSecondary,
        kind === "danger" && styles.buttonDanger,
        disabled && styles.buttonDisabled,
        style,
      ]}
    >
      <Text style={[styles.buttonText, kind !== "primary" && { color: kind === "danger" ? colors.danger : colors.brand }]}>
        {label}
      </Text>
    </Pressable>
  );
}

/** A row of tabs; only the selected tab's content is shown by the caller. */
export function Tabs<K extends string>({
  tabs,
  selected,
  onSelect,
  color = colors.brand,
  small,
}: {
  tabs: { key: K; label: string }[];
  selected: K;
  onSelect: (key: K) => void;
  color?: string;
  small?: boolean;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll} contentContainerStyle={styles.tabsRow}>
      <View style={styles.tabsInner} accessibilityRole="tablist">
        {tabs.map((tab) => {
          const active = tab.key === selected;
          return (
            <Pressable
              key={tab.key}
              onPress={() => onSelect(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={[styles.tabItem, small && styles.tabItemSmall, active && { borderBottomColor: color }]}
            >
              <Text style={[styles.tabLabel, small && { fontSize: 14 }, active && { color, fontWeight: "800" }]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

export function Section({ title, tone, children }: { title: string; tone?: Tone; children: React.ReactNode }) {
  const color = tone ? tones[tone][0] : null;
  return (
    <View style={[styles.section, color ? { borderLeftWidth: 5, borderLeftColor: color } : null]}>
      <Text style={[styles.sectionTitle, color ? { color } : null]}>{title}</Text>
      {children}
    </View>
  );
}

export function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bulletDot}>•</Text>
      <Text style={styles.body}>{children}</Text>
    </View>
  );
}

export function Notice({ kind = "warn", children }: { kind?: "warn" | "danger" | "info"; children: React.ReactNode }) {
  const palette =
    kind === "danger"
      ? { bg: colors.dangerSoft, fg: colors.danger }
      : kind === "info"
        ? { bg: colors.brandSoft, fg: colors.brand }
        : { bg: colors.warnSoft, fg: colors.warn };
  return (
    <View style={[styles.notice, { backgroundColor: palette.bg }]}>
      <Text style={[styles.noticeText, { color: palette.fg }]}>{children}</Text>
    </View>
  );
}

export function ExternalLink({ label, url }: { label: string; url: string }) {
  return (
    <Pressable accessibilityRole="link" onPress={() => Linking.openURL(url).catch(() => undefined)}>
      <Text style={styles.link}>{label} ↗</Text>
    </Pressable>
  );
}

export function usd([low, high]: [number, number]): string {
  return `$${low}–$${high}`;
}

// --- Destination photos (loaded from Wikipedia, cached for the session) ------

interface WikiSummary {
  photo: string | null;
  extract: string | null;
}

const NO_SUMMARY: WikiSummary = { photo: null, extract: null };
const wikiCache = new Map<string, WikiSummary>();

/** Photo and opening paragraph of a Wikipedia page. Empty title = no lookup. */
export function useWikiSummary(title: string): WikiSummary {
  const [summary, setSummary] = useState<WikiSummary>(wikiCache.get(title) ?? NO_SUMMARY);
  useEffect(() => {
    const cached = wikiCache.get(title);
    if (cached || !title) {
      setSummary(cached ?? NO_SUMMARY);
      return;
    }
    let cancelled = false;
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const result: WikiSummary = {
          photo: typeof data?.thumbnail?.source === "string" ? data.thumbnail.source : null,
          extract: typeof data?.extract === "string" && data.extract ? data.extract : null,
        };
        wikiCache.set(title, result);
        if (!cancelled) setSummary(result);
      })
      .catch(() => {
        wikiCache.set(title, NO_SUMMARY);
      });
    return () => {
      cancelled = true;
    };
  }, [title]);
  return summary;
}

export function useWikiPhoto(title: string): string | null {
  return useWikiSummary(title).photo;
}

export const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: { backgroundColor: colors.brand, borderColor: colors.brand },
  chipText: { color: colors.ink, fontSize: 14 },
  chipTextActive: { color: "#FFFFFF", fontWeight: "600" },
  button: {
    backgroundColor: colors.brand,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.brand,
  },
  buttonSecondary: { backgroundColor: colors.card },
  buttonDanger: { backgroundColor: colors.card, borderColor: colors.danger },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  section: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.line,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: colors.ink, marginBottom: 8 },
  body: { fontSize: 15, lineHeight: 22, color: colors.ink, flex: 1 },
  muted: { fontSize: 13, lineHeight: 18, color: colors.muted },
  bulletRow: { flexDirection: "row", marginBottom: 4 },
  bulletDot: { width: 16, fontSize: 15, lineHeight: 22, color: colors.muted },
  notice: { borderRadius: 12, padding: 12, marginBottom: 12 },
  noticeText: { fontSize: 14, lineHeight: 20 },
  link: { color: colors.brand, fontSize: 15, fontWeight: "600", paddingVertical: 4 },
  tabsScroll: { flexGrow: 0, marginBottom: 12 },
  tabsRow: { flexGrow: 1 },
  tabsInner: { flexDirection: "row", flexGrow: 1, borderBottomWidth: 1, borderBottomColor: colors.line },
  tabItem: { paddingHorizontal: 7, paddingVertical: 11, borderBottomWidth: 3, borderBottomColor: "transparent", marginBottom: -1 },
  tabItemSmall: { paddingHorizontal: 9, paddingVertical: 8 },
  tabLabel: { fontSize: 14, fontWeight: "600", color: colors.muted },
  banner: { borderRadius: 18, padding: 18, marginBottom: 14 },
  bannerTitle: { fontSize: 24, fontWeight: "800", color: "#FFFFFF" },
  bannerSubtitle: { fontSize: 15, lineHeight: 21, color: "#FFFFFF", marginTop: 6 },
  tag: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, marginRight: 6, marginTop: 6 },
  tagText: { color: "#FFFFFF", fontSize: 12, fontWeight: "700" },
  h1: { fontSize: 24, fontWeight: "800", color: colors.ink },
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, width: "100%", maxWidth: 960, alignSelf: "center" },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: colors.card,
    color: colors.ink,
  },
});
