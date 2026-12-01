import { describe, expect, it } from "vitest";
import {
  buildLineIndex,
  cleanCitations,
  isExactQuote,
  isSoapNote,
  numberLines,
  parseLlmJson,
  splitBySpeaker,
  splitLines,
  splitSentences,
  validCitations,
  type SoapNote,
} from "./d04-parsing.js";

describe("d04 parsing", () => {
  it("1. splitLines", () => {
    expect(splitLines("a\n\n  b  \r\nc")).toEqual(["a", "b", "c"]);
    expect(splitLines("")).toEqual([]);
    expect(splitLines("only one")).toEqual(["only one"]);
  });

  it("2. numberLines", () => {
    expect(numberLines(["Hi", "Hello"])).toBe("1: Hi\n2: Hello");
    expect(numberLines([])).toBe("");
  });

  it("3. splitBySpeaker", () => {
    expect(splitBySpeaker("Doctor: How are you? Patient: Not great. Doctor: Why?")).toEqual([
      { speaker: "Doctor", text: "How are you?" },
      { speaker: "Patient", text: "Not great." },
      { speaker: "Doctor", text: "Why?" },
    ]);
    expect(splitBySpeaker("intro text Patient: Hi")).toEqual([{ speaker: "Patient", text: "Hi" }]);
    expect(splitBySpeaker("no labels here")).toEqual([]);
  });

  it("4. splitSentences", () => {
    expect(splitSentences("Fever is 101.2 today. Any cough? Yes!")).toEqual([
      "Fever is 101.2 today.",
      "Any cough?",
      "Yes!",
    ]);
    expect(splitSentences("  One.   Two.  ")).toEqual(["One.", "Two."]);
    expect(splitSentences("no punctuation")).toEqual(["no punctuation"]);
  });

  it("5. validCitations", () => {
    expect(validCitations([1, 3], 3)).toBe(true);
    expect(validCitations([], 3)).toBe(true);
    expect(validCitations([0], 3)).toBe(false);
    expect(validCitations([4], 3)).toBe(false);
    expect(validCitations([1.5], 3)).toBe(false);
  });

  it("6. cleanCitations", () => {
    expect(cleanCitations([3, 1, 3, 9, 0], 5)).toEqual([1, 3]);
    expect(cleanCitations([], 5)).toEqual([]);
    const input = [2, 1];
    cleanCitations(input, 5);
    expect(input).toEqual([2, 1]); // don't mutate the input
  });

  it("7. isExactQuote", () => {
    expect(isExactQuote("sore throat", "I have a sore throat")).toBe(true);
    expect(isExactQuote("  sore throat ", "I have a sore throat")).toBe(true);
    expect(isExactQuote("Sore throat", "I have a sore throat")).toBe(false);
    expect(isExactQuote("   ", "I have a sore throat")).toBe(false);
  });

  it("8. parseLlmJson", () => {
    expect(parseLlmJson('{"a":1}')).toEqual({ a: 1 });
    expect(parseLlmJson('```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(parseLlmJson('```\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(parseLlmJson("  {\"a\":1}  ")).toEqual({ a: 1 });
    expect(parseLlmJson("Sure! Here you go")).toBeNull();
    expect(parseLlmJson("")).toBeNull();
  });

  it("9. isSoapNote", () => {
    const good = {
      subjective: [{ text: "Sore throat", lines: [2] }],
      objective: [],
      assessment: [{ text: "Viral", lines: [5] }],
      plan: [{ text: "Rest", lines: [5, 6] }],
      extra: "ok",
    };
    expect(isSoapNote(good)).toBe(true);
    expect(isSoapNote(null)).toBe(false);
    expect(isSoapNote("note")).toBe(false);
    expect(isSoapNote({ ...good, plan: undefined })).toBe(false);
    expect(isSoapNote({ ...good, plan: "Rest" })).toBe(false);
    expect(isSoapNote({ ...good, plan: [{ text: "Rest", lines: "5" }] })).toBe(false);
    expect(isSoapNote({ ...good, plan: [{ text: 5, lines: [5] }] })).toBe(false);
    expect(isSoapNote({ ...good, plan: [{ text: "Rest", lines: ["5"] }] })).toBe(false);
  });

  it("10. buildLineIndex", () => {
    const note: SoapNote = {
      subjective: [],
      objective: [{ text: "Temp 101.2", lines: [5] }],
      assessment: [],
      plan: [{ text: "Rest", lines: [5, 6] }],
    };
    const idx = buildLineIndex(note);
    expect(idx.get(5)).toEqual(["Temp 101.2", "Rest"]);
    expect(idx.get(6)).toEqual(["Rest"]);
    expect(idx.has(1)).toBe(false);
    expect(idx.size).toBe(2);
  });
});
