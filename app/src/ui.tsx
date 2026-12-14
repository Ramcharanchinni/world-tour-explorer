import { useEffect, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import type { Category } from "./api";

export const colors = {
  bg: "#F4F6F5",
  card: "#FFFFFF",
  ink: "#12211F",
  muted: "#5C6B68",
  line: "#DDE4E2",
  brand: "#0E6B5C",
  brandSoft: "#E1F1ED",
  warn: "#8A5A00",
  warnSoft: "#FFF4D9",
  danger: "#A12B2B",
  dangerSoft: "#FBE6E6",
};

export const categoryLabel: Record<Category, string> = {
  nature: "Nature",
  waterfall: "Waterfalls",
  historic: "Historic",
};

const categoryTint: Record<Category, string> = {
  nature: "#2E7D4F",
  waterfall: "#1F6FA8",
  historic: "#9A5B1E",
};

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

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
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
