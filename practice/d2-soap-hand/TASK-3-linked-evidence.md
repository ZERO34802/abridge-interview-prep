# Day 3 (by hand): Linked Evidence

Extend your **existing** Day 2 app in this folder; no new setup. This is practice for the
"now add X" extension that often comes partway through the round.

**No AI for writing code.** Ask Claude for explanations only.
Rule: **core first, working end to end.** Robustness beyond the core goes on a "would do next" list.

## Goal
Every statement in the SOAP note links back to the transcript lines it came from.
Clicking a statement highlights those lines in the transcript, so a clinician can check
the AI didn't make anything up.

## Core
1. **Number the transcript lines** before sending them to Claude (line 1, line 2, ...).
2. **Change the output shape.** Each SOAP section becomes a list of statements, and each statement
   carries the line numbers it's based on. Example:
   `{ "subjective": [ { "text": "Sore throat and fever for 3 days", "lines": [2] } ], ... }`
3. **Verify the citations** on the server before saving: every line number must exist in the transcript.
   Decide (and be ready to explain) what you do with a bad citation: drop it, flag it, or reject the note.
4. **Save** the new shape and return it.
5. **UI:** show the transcript (numbered) next to the SOAP note. Clicking a statement highlights its lines.

**Done when:** with the sample transcript, clicking "Temperature 101.2°F" highlights the line where
the doctor said it, and clicking a plan statement highlights the doctor's advice line.

## Extra (only after the core works)
- Statements with **no** citation are visibly marked ("unsupported").
- Clicking a transcript line highlights the statements that cite it (the reverse direction).

## Be ready to explain
- Why you number lines yourself instead of trusting the model to quote text.
- How you verified the citations, and what you do when they're wrong.

## When you finish
Send Claude: time spent, what works, your "would do next" list, and your answers to the two questions above.
