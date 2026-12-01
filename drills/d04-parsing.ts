// Day 4 drills: PARSING text and LLM output (for Linked Evidence)
// Run: npx vitest run d04
// Target: under 5 minutes each. Stuck 5+ minutes? Ask Claude for a HINT, not the answer.
// Replace each `throw new Error("TODO")` with your implementation.

/** A statement in the SOAP note, with the transcript line numbers (1-based) it is based on. */
export interface Statement {
  text: string;
  lines: number[];
}

export interface SoapNote {
  subjective: Statement[];
  objective: Statement[];
  assessment: Statement[];
  plan: Statement[];
}

/**
 * 1. Split a transcript into lines. Trim each line and drop empty ones.
 *    Must handle both "\n" and "\r\n" line endings.
 *   "a\n\n  b  \r\nc" -> ["a", "b", "c"]
 */
export function splitLines(transcript: string): string[] {
  throw new Error("TODO");
}

/**
 * 2. Number lines for the prompt, 1-based, one per line, format "N: text".
 *   ["Hi", "Hello"] -> "1: Hi\n2: Hello"
 *   [] -> ""
 */
export function numberLines(lines: string[]): string {
  throw new Error("TODO");
}

/**
 * 3. Split text that has speaker labels but NO newlines into turns.
 *    Labels are "Doctor:" or "Patient:" (exact case). Text before the first label is ignored.
 *    Trim each turn's text.
 *   "Doctor: How are you? Patient: Not great. Doctor: Why?"
 *     -> [{ speaker: "Doctor", text: "How are you?" },
 *         { speaker: "Patient", text: "Not great." },
 *         { speaker: "Doctor", text: "Why?" }]
 *   Hint: a regex with the g flag, or split with a capturing group.
 */
export function splitBySpeaker(text: string): { speaker: string; text: string }[] {
  throw new Error("TODO");
}

/**
 * 4. Split a paragraph into sentences. A sentence ends with . ? or ! FOLLOWED BY whitespace
 *    (or the end of the text). Keep the punctuation. Trim, drop empty.
 *    "101.2" must NOT be split (no whitespace after the dot).
 *   "Fever is 101.2 today. Any cough? Yes!" -> ["Fever is 101.2 today.", "Any cough?", "Yes!"]
 */
export function splitSentences(text: string): string[] {
  throw new Error("TODO");
}

/**
 * 5. True if EVERY citation is a valid 1-based line number for a transcript with `lineCount` lines:
 *    an integer, >= 1, <= lineCount. An empty array is valid (true).
 *   validCitations([1, 3], 3) -> true
 *   validCitations([0], 3) -> false;  validCitations([4], 3) -> false;  validCitations([1.5], 3) -> false
 */
export function validCitations(citations: number[], lineCount: number): boolean {
  throw new Error("TODO");
}

/**
 * 6. Keep only valid citations (same rule as #5), remove duplicates, sort ascending.
 *   cleanCitations([3, 1, 3, 9, 0], 5) -> [1, 3]
 */
export function cleanCitations(citations: number[], lineCount: number): number[] {
  throw new Error("TODO");
}

/**
 * 7. Is `segment` an exact quote from `transcript`? Trim the segment first.
 *    An empty (or whitespace-only) segment is NOT a quote.
 *   isExactQuote("sore throat", "I have a sore throat") -> true
 *   isExactQuote("Sore throat", "I have a sore throat") -> false (case matters: it must be exact)
 */
export function isExactQuote(segment: string, transcript: string): boolean {
  throw new Error("TODO");
}

/**
 * 8. Parse JSON from LLM output safely. The model sometimes wraps JSON in a markdown fence:
 *      ```json\n{...}\n```   or   ```\n{...}\n```
 *    Strip such a fence if present, then parse. Return null if parsing fails (never throw).
 *   parseLlmJson('{"a":1}') -> { a: 1 }
 *   parseLlmJson('```json\n{"a":1}\n```') -> { a: 1 }
 *   parseLlmJson('Sure! Here you go') -> null
 */
export function parseLlmJson(text: string): unknown {
  throw new Error("TODO");
}

/**
 * 9. Type guard: is `x` a SoapNote? All four sections must exist and be arrays, and every item
 *    must have `text` (string) and `lines` (array of numbers). Extra keys are allowed.
 *    Use: typeof, Array.isArray, every. Never use `as` to cheat.
 */
export function isSoapNote(x: unknown): x is SoapNote {
  throw new Error("TODO");
}

/**
 * 10. Reverse index: for each transcript line number, which statement texts cite it?
 *    Lines nobody cites are not in the map.
 *   note with objective: [{ text: "Temp 101.2", lines: [5] }], plan: [{ text: "Rest", lines: [5, 6] }]
 *     -> Map { 5 => ["Temp 101.2", "Rest"], 6 => ["Rest"] }
 *    Order within each array: subjective, objective, assessment, plan, then statement order.
 */
export function buildLineIndex(note: SoapNote): Map<number, string[]> {
  throw new Error("TODO");
}
