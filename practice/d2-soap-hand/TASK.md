# Day 2 (by hand): Transcript → SOAP note

**No AI for writing code.** Ask Claude for explanations only.
Rule: **core first, working end to end.** Robustness beyond the core goes on a "would do next" list.

## Stack
- `client/`: Vite + React
- `server/`: Node + Express, MongoDB (Mongoose)
- `server/.env`: `MONGODB_URI` and `ANTHROPIC_API_KEY`. Never committed; check `git status` before committing.

---

## Step 1: Setup (target: under 20 min, timed)
- `client/` shows the heading "SOAP Notes".
- `server/` runs Express on port 3001, `GET /api/health` returns `{ "ok": true }`, and `npm run dev` works.
- The page calls `/api/health` through the Vite proxy and shows the result.
- MongoDB connects before the server starts listening.

**Done:** both apps start with `npm run dev`; the browser shows the health result.

## Step 2: Generate endpoint
`POST /api/notes/generate` with body `{ "transcript": "..." }`
- 400 if `transcript` is missing, not a string, or empty after trimming.
- Send the transcript to Claude (`@anthropic-ai/sdk`) and ask for a SOAP note as **JSON** with four string fields:
  `subjective`, `objective`, `assessment`, `plan`.
- Parse the response and check all four fields exist and are strings. If not, return **502** with a message.
- Save `{ transcript, soap, createdAt }` and return **201** with the saved note.

**Done:** curl with the sample transcript below returns 201 with a sensible SOAP note, and it's in the DB.

## Step 3: UI
- A textarea for the transcript and a Generate button.
- A **loading state** while waiting for the LLM (it takes a few seconds).
- The four SOAP sections displayed after a successful response.
- An error message on screen if generation fails.

**Done:** pasting the sample transcript in the browser shows the SOAP note on screen.

## Extra (only after the core works)
- A list of past notes; click one to view it.

---

## Sample transcript
```
Doctor: What brings you in today?
Patient: I've had a sore throat and fever for three days.
Doctor: Any cough?
Patient: A little, mostly at night.
Doctor: Your temperature is 101.2 and your throat looks red with some swelling.
Doctor: It looks like a viral infection. Rest, fluids, and ibuprofen for the fever. Come back if it lasts more than a week.
```

## When you finish
Send Claude: time per step, what works, and your "would do next" list.
