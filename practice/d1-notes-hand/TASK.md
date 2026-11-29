# Day 1 (by hand): Visit Notes

**No AI for writing code.** Docs, MDN and your old code-along are fine.
**Time cap: 2.5 h total.** Stuck for 15+ minutes on one thing? Ask Claude for a hint.
Start a timer, and write down every error you hit (message plus fix) in `LOG.md` as you go.

## Stack
- `client/`: Vite + React (JS or TS, your choice; pick what you'll use in the interview)
- `server/`: Node + Express (TypeScript, ES modules, `tsx watch`)
- Database: **MongoDB** (Atlas or local). The connection string goes in `server/.env`, never committed.

Both folders start empty: create them yourself (`npm create vite@latest client`, `npm init -y` in `server/`).

---

## Milestone 1: Setup (target 30–40 min)
1. `client/` shows the heading "Visit Notes".
2. `server/` runs Express on port **3001**. `GET /api/health` returns `{ "ok": true }`.
3. The React page calls `/api/health` and shows the result on screen (handle the CORS issue: Vite proxy or the `cors` package; know why you need one).
4. The server connects to MongoDB **before** `app.listen`, and logs a clear error and exits if the connection string is missing or the connection fails.

**Done:** `npm run dev` in each folder starts it; the browser shows the health result.

## Milestone 2: API
A note has: `patientName` (string), `text` (string), `createdAt` (date).

| Route | Success | Errors |
|---|---|---|
| `POST /api/notes` | **201** + the created note | **400** if `patientName` or `text` is missing, not a string, or empty after trimming |
| `GET /api/notes` | **200** + all notes, newest first | |
| `DELETE /api/notes/:id` | **200** (or 204) | **400** invalid id format, **404** no such note |

Every route: exactly one response on every path; unexpected errors → **500** with a generic message, real error logged with `console.error`.

**Done:** every row tested with curl or Postman, including each error case.

## Milestone 3: UI
1. A form (patient name + note text) that creates a note. Disable the button while submitting.
2. A list of notes, newest first, with a delete button on each.
3. **Three states** for loading the list: loading, error (with a message), success. Plus an empty state ("No notes yet").
4. After create or delete, the list updates without a page reload.
5. Show the server's error message if create fails (e.g. empty name).

**Done:** all of the above works in the browser; stop the server and confirm the error state shows.

---

## When you finish (or hit the cap)
Report to Claude:
- Total time, and time per milestone
- Every error from `LOG.md` and how you fixed it
- What you'd do differently next time

Then commit: `git add practice/d1-notes-hand && git commit -m "practice: day 1 visit notes (by hand)"`
