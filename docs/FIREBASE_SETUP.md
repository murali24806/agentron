# Firebase setup for Agentron

This sets up the one Firebase project that the team dashboard on the site (`/login`, `/team`) and the organiser app (`admin/`) share. Plan on about 45 minutes. When you are done, the database holds no demo or sample data, only the organiser accounts and an empty live board, ready for the team sheet to be imported.

Everything here runs on the free **Spark** plan. Do not upgrade to Blaze; nothing needs it.

## What you need

- The Google account that should own the project. Use a shared club or organiser account, not a personal one, so ownership doesn't leave with one person.
- Access to the site's Vercel project.
- The repo on `main`, with `npm install` run in the root and in `admin/`.
- Node 22 or later. Java 21 or later is only needed to run the local emulators and rule tests.

## 1. Create the project

1. Go to https://console.firebase.google.com and click **Create a project**.
2. Name it `agentron-2026`. The project ID is fixed once created.
3. Turn **off** Google Analytics. It isn't needed.
4. Check that the plan shown at the bottom left is **Spark**.

## 2. Turn on sign-in

**Build → Authentication → Get started**, then on the **Sign-in method** tab:

1. **Google**: enable it, pick the project support email, and save.
2. **Email/Password**: enable the first switch only (not "Email link") and save. This is for leads without a Google account; organisers create their logins from the admin app.

On the **Settings → Authorized domains** tab, add:

- the site's domain (the Vercel domain and the custom domain, if there is one)
- the admin domain you will use in step 7, for example `admin.<site-domain>`

`localhost` is already listed. Without these entries, Google sign-in fails with `auth/unauthorized-domain`.

## 3. Create the database

**Build → Firestore Database → Create database**:

1. Choose **Standard edition** if asked.
2. Location: **asia-south1 (Mumbai)**. This cannot be changed later.
3. Start in **production mode**. The real rules are deployed in step 6.

## 4. Register the web app

**Project settings** (gear icon) → **General** → **Your apps** → the **Web** (`</>`) icon:

1. Nickname: `agentron-web`. Leave Firebase Hosting unticked.
2. Copy four values from the config shown: `apiKey`, `authDomain`, `projectId`, `appId`.

These values are public by design. They end up in the browser bundle anyway, and the security rules decide who can do what. They are still kept out of git so that local and production settings don't get mixed up.

## 5. Add the config

The same four values go to four places.

**Local site.** Create `.env.local` in the repo root:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=agentron-2026.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=agentron-2026
VITE_FIREBASE_APP_ID=...
```

**Local admin.** Put the same lines in `admin/.env.local`.

**Vercel, site project.** Go to **Settings → Environment Variables** and add the four `VITE_FIREBASE_*` variables for Production and Preview. Then redeploy, because Vite bakes them in at build time.

**Vercel, admin project.** Add the same four variables in step 7.

Do **not** set `VITE_USE_EMULATORS` anywhere outside your own machine. When it is `true`, the apps talk to the local emulators instead of the real project.

## 6. Deploy the security rules

From the `admin/` folder:

```sh
npx firebase login
npx firebase use --add          # pick agentron-2026, alias it "default"
npm run test:rules              # optional, needs Java: all 20 should pass
npm run deploy:rules
```

Afterwards, open **Firestore → Rules** in the console. It should show the contents of `admin/firestore.rules`, not the default "deny all" rules.

## 7. Deploy the admin app

Make a second Vercel project from the same GitHub repo:

1. **Add New → Project**, pick the `agentron` repo.
2. **Root Directory**: `admin`. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.
3. Add the four `VITE_FIREBASE_*` environment variables.
4. Deploy, then add the custom domain (for example `admin.<site-domain>`) under **Settings → Domains**.
5. Make sure that domain is in Firebase **Authorized domains** (step 2).

The admin app uses `#` routes, so it needs no rewrites.

The admin app can also be served from Firebase Hosting instead (`npm run deploy` in `admin/`). Pick one, not both.

## 8. Make yourself the first admin

1. Open the admin app and click **Sign in with Google**.
2. You will see **"Not on the organiser list"** with your user ID. Copy it.
3. In the console, go to **Firestore → Start collection**:
   - Collection ID: `admins`
   - Document ID: your user ID
   - Fields:
     - `role` (string): `admin`
     - `email` (string): your email in lowercase
     - `name` (string): your name
4. Reload the admin app. You are in.

Add every other organiser from **Setup & import → Organisers**:

1. They sign in once and send you the user ID they see.
2. Pick a role:
   - **Desk**: check-in, teams and queries.
   - **Admin**: everything.

## 9. Start clean: no mock data

The real project must start empty. Here is what to check.

- **Never run `npm run seed` against the real project.** It only writes demo teams to the local emulators (it connects to `127.0.0.1`), but the rule is simple: the seed is for local testing only.
- **The site has no built-in teams any more.** The old hardcoded lead passwords and the AG-101…104 demo teams were removed when the dashboard moved to Firebase. Announcements and problem statements now come only from the live board.
- **Old browser data is ignored.** Anyone who used the old dashboard has a leftover `agentron_command_center_v2` entry in localStorage. Nothing reads it.
- In the admin app, open **Setup & import** and click **Create live board**. This writes `board/live` with:
  - every lock open
  - the default deadlines (Round 1 deck: Dec 29, 6:00 PM IST; final links: Dec 30, 5:00 AM IST)
  - no announcements
  - no problem statements
- Check **Firestore → Data**. It should hold only:
  - `admins`: the organisers you added
  - `board/live`: as above
  - no `teams`, `queries` or `secret` collections yet
- If you tested anything against the real project, delete those test documents before handing over.

Then hand over for the team import (next section).

## 10. Import the teams from the Excel sheet

Done in **Setup & import → Import teams**.

The sheet needs one row per team, with these columns. Any header names work, because you match them up on screen:

| Needed | Column |
| --- | --- |
| Yes | Team name |
| Yes | Team lead name |
| Yes | Team lead email. This must be the Google account the lead will sign in with. |
| Optional | Up to three other member-name columns |

1. In Excel, go to **File → Save As → CSV UTF-8 (Comma delimited)**. In Google Sheets, use **File → Download → CSV**.
2. Choose the file. The app guesses the columns; check the three dropdowns and tick the member columns.
3. Leave the code prefix `AG-` and first number `101` unless you want something else.
4. Read the preview. Rows are skipped, with the reason shown, when:
   - the email is malformed
   - the email appears twice in the file
   - the lead's email already has a team
5. Click **Import N teams**.

Re-importing an updated sheet later only adds the new teams; existing ones are skipped. Rooms and desks are set per team on the **Teams** screen, or at check-in.

For a lead with no Google account, open **Setup → Password login for a lead**, pick the team and create a login. The password is shown once; hand it over in person.

## 11. Check it works

1. **Lead login:** sign in on the site's `/login` with a lead's Google account from the sheet. You should land on that team's dashboard.
2. **Wrong email:** sign in with a Google account that is not in the sheet. You should see "No team is registered with …" and be signed out.
3. **Submission:** submit a test deck link from the lead's dashboard. It appears under **Submissions** in the admin app within seconds. Afterwards, either have the lead submit their real link over it, or reset `pptSubmission` on that team's document in the Firestore console.
4. **Query:** raise a query, reply from **Queries**, and confirm the reply appears on the team's page.
5. **Lock:** flip the **Round 1 deck** lock on **Overview**. The lead's submit button changes to "Locked by the organisers". Flip it back.

## On the event days

- **Locks are manual.** Flip them at each cutoff from **Overview**.
- **Problem statements:** at kickoff, write them under **Problem statements**, click **Save drafts**, then **Release to teams**.
- **Backups:** download one from **Setup → Backup** before each cutoff.
- **Free quota:** 50k reads and 20k writes a day, resetting at 1:30 PM IST. That is plenty for a few hundred teams. You can check usage under **Firestore → Usage**.
- **No file uploads.** File storage needs the paid plan, so teams submit Slides, Drive and GitHub links.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `auth/unauthorized-domain` on sign-in | Add the domain under Authentication → Settings → Authorized domains. |
| Pop-up closes, or "browser blocked the sign-in window" | Allow pop-ups for the site. |
| Lead sees "No team is registered with …" | Their Google email differs from the sheet. Fix `Lead email` on the Teams screen, or create a password login. |
| "Missing or insufficient permissions" everywhere | Rules not deployed (step 6), or deployed to a different project. Run `npx firebase use` to check which project is active. |
| Admin app says "Firebase is not configured" | `admin/.env.local` or the Vercel variables are missing. Rebuild after adding them. |
| Site `/login` says "Team login opens closer to the event" | Same as above, but for the site project. |
| Organiser stuck on "Not on the organiser list" | Their `admins/<uid>` doc is missing, or the ID was copied wrong. |
