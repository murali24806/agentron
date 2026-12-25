# Agentron Admin

Organiser console for Agentron 2026 (Dec 29–30, VIIT Duvvada). It lives in `admin/` of the site repo as its own small Vite app, and shares one Firebase project with the site: leads use the site's team dashboard (`/login`, `/team`), and organisers use this app.

Run every command below from this `admin/` folder, or from the repo root with `npm run admin:dev`, `npm run admin:build` and `npm run admin:test-rules`.

Runs on the free Spark plan. There are no Cloud Functions, so all access control lives in [`firestore.rules`](firestore.rules). The rules are tested in [`tests/rules.test.mjs`](tests/rules.test.mjs).

## Screens

| Screen | Who | What |
| --- | --- | --- |
| Overview | all | Live counts, the four submission locks, deadlines |
| Check-in desk | all | Search a team or person, then check them in with one click |
| Teams | all | Edit room, desk, names and lead email; pause access; see links |
| Queries | all | Help requests, sorted by urgency; reply and resolve |
| Submissions | all | Deck, Drive and GitHub links with late flags; CSV export for judges |
| Announcements | admin | Post, pin, hide and edit posts on every team's dashboard |
| Problem statements | admin | Draft privately, then release to teams |
| Setup & import | admin | Create the live board, set deadlines, import the Google Form CSV, create password logins for leads, manage organisers, download a backup |

## Data

| Path | Contents |
| --- | --- |
| `teams/{teamCode}` | One doc per team. Leads update only members' names, their problem pick and their links. Submission times come from the server. |
| `board/live` | Locks, deadlines, announcements and released problem statements. Any signed-in user can read it. |
| `secret/problems` | Draft problem statements. Organisers only. |
| `queries/{id}` | Help requests. A lead creates and reads their own; staff reply. |
| `admins/{uid}` | Organisers. `role` is `admin` (everything) or `desk` (check-in, teams, queries). |

## First-time setup

Follow [docs/FIREBASE_SETUP.md](../docs/FIREBASE_SETUP.md). It covers creating the project, the config for both apps, deploying the rules, the first admin, starting with no mock data, and importing the team sheet.

## Local development with emulators

Requires Java 21 or later. The pinned `firebase-tools` 15 still supports Java 21; version 16 needs Java 25.

```sh
npm install
npm run emulators            # Auth :9099, Firestore :8080, UI :4000
npm run seed                 # demo teams, board and three logins (see scripts/seed-emulator.mjs)
VITE_USE_EMULATORS=true npm run dev
```

With emulators on, the sign-in screen also has an email and password form. Use `admin@agentron.test` / `admin-pass-123`.

On the site (repo root), run `VITE_USE_EMULATORS=true npm run dev`, then log in as `lead@agentron.test` / `lead-pass-123` using "No Google account?".

```sh
npm run test:rules           # starts a Firestore emulator and runs the rules tests
```

## Spark limits to keep in mind

- **Quotas:** 50k document reads and 20k writes a day. They reset at midnight Pacific, which is 1:30 PM IST. Live listeners only re-read the documents that changed, and both apps use the offline cache.
- **No file uploads:** Cloud Storage needs the Blaze plan, so submissions are links (Slides, Drive, GitHub).
- **Account creation:** about 100 new accounts per hour from one IP. This only matters if you create many password logins at once.

## Deploy

`npm run deploy` builds and deploys to Firebase Hosting. Point the admin subdomain at it under **Hosting → Add custom domain**.
