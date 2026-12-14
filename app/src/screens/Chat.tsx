import { useRef, useState, type ComponentRef } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { sendChat, type ChatMessage } from "../api";
import { Banner, Button, Chip, ExternalLink, colors, styles as ui } from "../ui";

const MAX_CHARS = 2000;
const starters = [
  "Cheapest way to reach Machu Picchu from Lima?",
  "Best waterfalls to see in October",
  "Where should I stay near Angkor Wat on a budget?",
  "Plitvice or Iguazú for a first big trip?",
];

export function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    try {
      const result = await sendChat(next);
      setMessages([...next, { role: "assistant", content: result.reply, sources: result.sources, notices: result.notices }]);
    } catch (e) {
      setMessages([
        ...next,
        { role: "assistant", content: e instanceof Error ? e.message : "Something went wrong.", error: true },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView style={ui.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        ref={scroller}
        style={{ flex: 1 }}
        contentContainerStyle={ui.content}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scroller.current?.scrollToEnd({ animated: true })}
      >
        <Banner tone="violet" title="Ask the travel assistant" subtitle="Any question about places, routes, stays, budgets or travel documents." />
        <View style={local.banner}>
          <Text style={local.bannerText}>
            Answers come from AI and web search and can be wrong or out of date. Confirm prices, visas and safety with official
            sources. The assistant cannot book or pay for anything, and you should never share card or passport numbers here.
          </Text>
        </View>

        {messages.length === 0 ? (
          <View style={local.starters}>
            {starters.map((s) => (
              <Chip key={s} label={s} onPress={() => send(s)} />
            ))}
          </View>
        ) : null}

        {messages.map((message, index) => (
          <View
            key={index}
            style={[
              local.bubble,
              message.role === "user" ? local.userBubble : local.botBubble,
              message.error && { backgroundColor: colors.dangerSoft, borderColor: colors.dangerSoft },
            ]}
          >
            <Text selectable style={[local.bubbleText, message.role === "user" && { color: "#FFFFFF" }, message.error && { color: colors.danger }]}>
              {message.content}
            </Text>
            {message.notices?.map((notice) => (
              <Text key={notice} style={local.noticeText}>
                {notice}
              </Text>
            ))}
            {message.sources && message.sources.length > 0 ? (
              <View style={local.sources}>
                <Text style={ui.muted}>Sources to check</Text>
                {message.sources.map((source) => (
                  <ExternalLink key={source.url} label={source.title} url={source.url} />
                ))}
              </View>
            ) : null}
          </View>
        ))}

        {busy ? (
          <View style={local.thinking}>
            <ActivityIndicator color={colors.brand} />
            <Text style={[ui.muted, { marginLeft: 10 }]}>Looking that up. This can take a little while.</Text>
          </View>
        ) : null}
      </ScrollView>

      <View style={local.composerWrap}>
        <View style={local.composer}>
          <TextInput
            style={[ui.input, { flex: 1, maxHeight: 120 }]}
            placeholder="Ask about places, routes, stays or budgets"
            placeholderTextColor={colors.muted}
            value={draft}
            onChangeText={setDraft}
            maxLength={MAX_CHARS}
            multiline
            onSubmitEditing={Platform.OS === "web" ? () => send(draft) : undefined}
            blurOnSubmit={Platform.OS === "web"}
            accessibilityLabel="Your question"
          />
          <Button label="Send" onPress={() => send(draft)} disabled={busy || draft.trim().length === 0} style={{ marginLeft: 8 }} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const local = StyleSheet.create({
  banner: { backgroundColor: colors.warnSoft, borderRadius: 12, padding: 12, marginTop: 10, marginBottom: 12 },
  bannerText: { color: colors.warn, fontSize: 13, lineHeight: 18 },
  starters: { flexDirection: "row", flexWrap: "wrap" },
  bubble: { borderRadius: 16, padding: 12, marginBottom: 10, maxWidth: "88%", borderWidth: 1 },
  userBubble: { alignSelf: "flex-end", backgroundColor: colors.brand, borderColor: colors.brand },
  botBubble: { alignSelf: "flex-start", backgroundColor: colors.card, borderColor: colors.line },
  bubbleText: { fontSize: 15, lineHeight: 22, color: colors.ink },
  noticeText: { marginTop: 8, fontSize: 13, lineHeight: 18, color: colors.warn },
  sources: { marginTop: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.line },
  thinking: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  composerWrap: { borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.bg },
  composer: { flexDirection: "row", alignItems: "flex-end", padding: 12, width: "100%", maxWidth: 960, alignSelf: "center" },
});
