// Input guardrails that run on the server before anything reaches the model.
// They are deliberately simple and deterministic so they can be unit-tested.

export const LIMITS = {
  messageChars: 2000,
  historyMessages: 20,
  historyChars: 24000,
  originChars: 80,
} as const;

/** Remove control characters and collapse runaway whitespace. */
export function cleanText(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();
}

function luhnValid(digits: string): boolean {
  let sum = 0;
  let double = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = digits.charCodeAt(i) - 48;
    if (double) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    double = !double;
  }
  return sum % 10 === 0;
}

export interface Redaction {
  text: string;
  /** Human-readable notes about what was removed, shown to the user. */
  notices: string[];
}

/**
 * Strip payment-card numbers before a message leaves our server. A travel
 * assistant never needs them, and people do paste them into chat boxes.
 */
export function redactSensitive(input: string): Redaction {
  const notices: string[] = [];
  const text = input.replace(/\b(?:\d[ -]?){13,19}\b/g, (match) => {
    const digits = match.replace(/\D/g, "");
    if (digits.length >= 13 && digits.length <= 19 && luhnValid(digits)) {
      if (notices.length === 0) {
        notices.push(
          "A payment card number was removed from your message before it was sent. Never share card details in chat.",
        );
      }
      return "[card number removed]";
    }
    return match;
  });
  return { text, notices };
}

/**
 * The trip origin is free text that ends up in a prompt, so it is restricted to
 * characters that can appear in a place name.
 */
export function isPlaceName(input: string): boolean {
  return input.length >= 2 && input.length <= LIMITS.originChars && /^[\p{L}\p{M} ,.'’()\-]+$/u.test(input);
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

/**
 * Keep only the most recent turns within the size budget, and make sure the
 * history starts with a user turn as the API requires.
 */
export function trimHistory(turns: ChatTurn[]): ChatTurn[] {
  let kept = turns.slice(-LIMITS.historyMessages);
  let total = kept.reduce((n, t) => n + t.content.length, 0);
  while (kept.length > 1 && total > LIMITS.historyChars) {
    total -= kept[0].content.length;
    kept = kept.slice(1);
  }
  while (kept.length > 0 && kept[0].role !== "user") kept = kept.slice(1);
  return kept;
}
