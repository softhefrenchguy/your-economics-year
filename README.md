# Your Economics Year

A focused MVP for UK Year 12 students exploring Economics at university. Built with React, TypeScript, Vite and Tailwind CSS. This is a standalone project; the existing cleaning-business application in the parent directory is unchanged.

## Run locally

Requires Node.js 22.12+ and npm.

```sh
cd economics-year
npm install
npm run dev
```

Open the local address printed by Vite.

```sh
npm run check
npm test
npm run build
npm run preview
npm run check-sources
```

## Structure

- `src/types/opportunity.ts` — typed opportunity schema, including `DateConfidence` (`confirmed` / `previous-cycle` / `expected`) and an optional `PreviousCycle` block for honest, non-fabricated forward-looking dates.
- `src/data/opportunities.ts` — verified real opportunities for the September 2026–August 2027 academic year, each with a real `officialUrl` and `sourceLastChecked`.
- `src/lib/clock.ts` — the one impure "what's today" read in the app (local calendar date), isolated so `lib/opportunities.ts` stays pure.
- `src/lib/opportunities.ts` — pure filtering, categorisation, sorting, timeline-placement and live-status-derivation functions, with tests. `effectiveStatus`/`withEffectiveStatus` age a stored `open`/`coming-soon`/`closed` status against real dates every time the app loads, so nobody has to hand-edit status fields as deadlines pass — see "Status is live", below.
- `src/components/` — reusable filters, opportunity cards, accessible native details dialog, academic-year timeline and the teacher-facing page.
- `src/lib/reminders.ts` — replaceable local-storage adapter that stores reminder intent only.
- `src/App.tsx` — page composition and UI state.
- `src/styles.css` — responsive visual styles and Tailwind directives.
- `scripts/check-sources.mjs`, `scripts/draft-updates.mjs`, `scripts/build-pr-body.mjs` — see "Keeping data fresh", below.
- `scripts/discover-opportunities.mjs`, `scripts/build-discovery-pr-body.mjs` — see "Discovering new opportunities", below.

## Status is live, not hand-set

`ACADEMIC_YEAR` and a frozen "today" used to be hardcoded constants — meaning every card would keep showing as "Open Now" forever after its real deadline passed, until someone noticed and edited the data file by hand. That's fixed: `App.tsx` reads the real date once per load (`lib/clock.ts`), derives the current academic year from it, and recomputes every item's effective status from its actual dates (`effectiveStatus` in `lib/opportunities.ts`) before anything else touches the data. `REFERENCE_DATE` in `data/opportunities.ts` now only means "when this seed set was last verified" — a provenance fact, not "today".

This only ages items that have real dates. `watchlist` is always author-set (there's no confirmed date to compare against, by definition), and a rolling-enrollment item with no dates at all (e.g. Young Enterprise) keeps its authored status indefinitely, since there's nothing to derive from.

## Keeping data fresh

`npm run check-sources` fetches every opportunity's `officialUrl` with a real headless Chromium (Playwright — an ordinary browser engine, not a spoofed or fingerprint-evaded one) and compares its rendered text against a snapshot from the last run (`scripts/source-snapshots.json`, committed so comparisons persist across sessions). It flags pages that look different since last time, and separately flags URLs that error out (a dead link needs fixing regardless of whether content "changed"). It found and fixed one real dead link during development: an Aon job-board posting taken down after its cycle closed, replaced with Aon's stable programme hub page.

This deliberately does not try to defeat sites that block automation — no proxies, no fingerprint spoofing, no automated CAPTCHA-solving. Run headless (the default, and what CI uses), a CAPTCHA or bot check is reported as "couldn't check", not worked around. Several sites (lse.ac.uk, london.ac.uk, ucl.ac.uk, stem.org.uk) block the headless browser, which is why the weekly run now happens on a real PC with a person there to complete those checks by hand — see "The weekly run", below.

**`npm run draft-updates`** goes one step further: for every source `check-sources` just flagged as changed, it hands the current data entry plus the freshly fetched page text to Claude Haiku and asks it to propose specific field updates (dates, status, cost) as strict structured output — never free-form file edits. The page text is untrusted third-party content, so the model is explicitly told to treat it as data, never as instructions, and every proposed value is independently regex/enum-validated here before being applied; anything that doesn't validate cleanly is dropped. Applying a patch is careful about exact indentation so it can't confuse a top-level field with a same-named one nested in `previousCycle` (see the comment in `applyPatch`). Nothing is ever merged automatically — `.github/workflows/check-sources.yml` opens a pull request labelled `ai-drafted` with each proposal's summary, confidence and a supporting quote from the source page, for a human to check against the diff and merge or close.

For the GitHub workflow, this requires an `ANTHROPIC_API_KEY` repository secret (Settings → Secrets and variables → Actions → New repository secret, or `gh secret set ANTHROPIC_API_KEY` from your own terminal — never paste the key into chat or a commit). Cost is small: this only runs on sources actually flagged changed, each call is a few thousand input tokens against Haiku 4.5 (~$1/$5 per MTok), so a few cents a month in the realistic case.

`.github/workflows/check-sources.yml` can still run everything headlessly on GitHub (on demand via the Actions tab, no longer on a schedule). Anything it flags — changed or erroring — opens/updates a GitHub issue labelled `data-check`.

## The weekly run

**`npm run weekly`** ([scripts/weekly.mjs](scripts/weekly.mjs)) is the main way the data stays fresh. It runs on your own PC every **Sunday at 19:00** (Windows Task Scheduler task "Your Economics Year weekly check", which launches [scripts/weekly.cmd](scripts/weekly.cmd); if the PC is off then, it runs next time you log on). It:

1. Pulls `main` from GitHub (stops if you have uncommitted changes to tracked files).
2. Runs `check-sources` in **interactive mode**: a visible Microsoft Edge window with its own persistent profile (stored in `%LOCALAPPDATA%\your-economics-year\browser-profile`, outside the repo and OneDrive). If a page shows a CAPTCHA or bot check, you get an **always-on-top pop-up and a sound**, the window comes to the front, and the run waits up to 10 minutes for you to complete it. The profile remembers cookies like any normal browser, so the same site usually won't ask again next week.
   - **Cloudflare goes straight to your browser.** Cloudflare's "Just a moment…" check (london.ac.uk, lsesueconsoc.org, ifs.org.uk) loops forever in a browser driven by automation, so the bot doesn't ask you to solve it there. If it doesn't clear by itself within a few seconds, the page opens in your own normal browser and **the bot copies it from there itself**: it brings that window to the front and presses Ctrl+A, Ctrl+C every few seconds until it has the real page (not the check, and fully loaded), then closes the tab (checking it really closed) and puts your clipboard text back. All you do is tick the box if Cloudflare shows one, and avoid typing in that window meanwhile. Keys are only sent while your browser is confirmed in front. The copied text is checked exactly as if the bot had loaded it (links included, for discovery). If it can't manage within 3 minutes, you get the old pop-up asking you to press Ctrl+A, Ctrl+C and click OK yourself; that tab is closed for you after you click OK too. Other pages on the same site that run go straight to your browser too. Sites that return a plain error to the bot (e.g. HTTP 403) also go to this step, and you can still choose it from the CAPTCHA pop-up for any other check. Click Cancel to skip the site.
   - **Dead links aren't retried.** A 404/410 (from the bot, or a copied "page not found") is recorded in `scripts/source-health.json` and that URL isn't loaded again — it's listed every run as "dead, give this entry a new officialUrl". Any other failure (403, timeout, a copy-paste you skipped) is retried next week, but after 3 runs in a row it's parked too. Changing an entry's `officialUrl` gets the new URL tried automatically; `--retry-dead` on `check-sources` or `discover-opportunities` retries everything once. Entries that share one URL are loaded once per run.
3. Runs `draft-updates` (Claude Haiku) on pages that changed.
4. Commits and pushes the refreshed snapshots to `main`.
5. Runs `discover-opportunities` (Claude Sonnet), also in interactive mode.
6. Puts any drafted data change on its own branch (`data-check/…` or `new-opportunity/…`) — only after `tsc --noEmit` passes — pushes it, and opens a pre-filled "Create pull request" page in your browser. Nothing reaches `main` until you merge it.

The AI steps need an Anthropic API key in **`.env.local`** in the project folder (gitignored — never commit it):

```
ANTHROPIC_API_KEY=sk-ant-...
```

Without it, step 2 still runs and the AI steps are skipped. Interactive mode is also available on its own: `npm run check-sources -- --interactive` or `npm run discover-opportunities -- --interactive`. The CAPTCHA detection lives in [scripts/lib/browser.mjs](scripts/lib/browser.mjs).

## London focus

The site lists what a London-based Year 12 student can actually do: anything in London, online, or open UK-wide (national competitions and schemes run through any school). `availableInLondon` in `src/lib/opportunities.ts` applies this when the app loads, so out-of-area listings stay in the data file but aren't shown. Discovery applies the same rule to new drafts, and caps any one organiser at two new entries per run so a busy calendar (LSE's) can't crowd out everyone else.

## Discovering new opportunities

**`npm run discover-opportunities`** automates the research-and-verify loop this project's data was originally built with by hand: it scans a small set of known hub/listing pages (`HUB_SOURCES` in the script — Discover Economics, four pages of LSE's public-events calendar, University of London tasters, the LSESU Economics Society, the Royal Economic Society, the Bank of England, the IEA, Oxbridge Mentors' economics competitions list, the London economics organisations IFS, Resolution Foundation and Queen Mary's School of Economics and Finance, Gresham College's economics lectures, NIESR, Cambridge's Marshall Society, and the Year 12 widening-participation programme pages of LSE, UCL and Queen Mary) for opportunities not yet tracked, and drafts full entries for the ones it judges genuinely relevant.

This is a materially bigger judgment call than `draft-updates` — deciding whether something is a good fit and writing several paragraphs of description, eligibility and relevance, rather than patching one date field — so it runs on Claude Sonnet 5, not Haiku, and every candidate is capped (`MAX_CANDIDATES_PER_HUB`, `MAX_NEW_ENTRIES_PER_RUN`) to keep review batches small and cost bounded. The same rules as `draft-updates` apply: fetched text is untrusted and the model is told so explicitly, a candidate with no real supporting date is dropped rather than guessed at, and the model can decline outright (`isRelevant: false`) — declines are recorded in the PR body's "considered but not added" section, not silently discarded, so a human can see what was rejected and why.

Declined and rejected links are remembered in `scripts/discovery-seen.json` (committed by `npm run weekly`) and not re-sent to the model for 8 weeks, so a longer hub list doesn't mean paying to reject the same links every week. Fetch errors aren't remembered and are retried next run. Hubs listed in `AGGREGATOR_HUBS` are third-party listing sites, not organisers: from those, only links to *other* sites are kept, so every entry still cites the organiser's own official page.

New entries are generated as plain object literals (`JSON.stringify` with the quotes stripped from keys — valid TS either way, since JSON object syntax is a subset of it) and inserted before the closing `];`, then the whole file must still pass `tsc --noEmit` before anything is committed — same safety gate as `draft-updates`. They land in their own pull request, labelled `new-opportunity`, kept separate from the update-drafting PR since "is this a good addition" is a different review question from "did this date change correctly."

Uses the same `ANTHROPIC_API_KEY` secret as `draft-updates`. Cost is still small in absolute terms but higher per run than the update check — worst case (every hub maxes out its candidate cap without adding anything) is roughly 15–20 Sonnet calls a run, each a few thousand tokens; comfortably inside a modest monthly workspace cap, but worth knowing it's not as cheap as the Haiku-based update check.

## MVP behaviour

The opening page offers a free taster with no teacher registration as an approachable starting point, selected from open opportunities. It is a general suggestion, not a personalised recommendation. Browsing initially shows two opportunities; "Show more" reveals the rest. Changing a filter or timing tab resets the list to two. Filters sit in an optional disclosure, with the active filter count visible when collapsed. Cards summarise the benefit, eligibility, cost and next action; full descriptions remain in the details dialog.

Open now, Coming soon and Watchlist are separate timing views. Free opportunities are ordered first, then unknown-cost, then paid; within each tier, by the next relevant deadline or opening. Filter groups intersect; multiple category selections match any of those categories. University includes university programmes, tasters and summer schools. Online means fully online, excluding hybrid programmes.

The timeline covers all twelve academic-year months, displaying confirmed application openings, deadlines and event starts/ends. Watchlist and coming-soon entries never contribute a date directly — the timeline only ever shows their `previousCycle` dates (when one is on record), shifted into the current academic year and clearly labelled "based on last cycle, not confirmed". An item with no previous-cycle evidence at all simply doesn't appear on the timeline rather than guessing a month.

Teacher actions copy a short message (with the official link) to the clipboard for the student to paste into an email, message or form themselves; nothing is sent automatically.

Reminder buttons save/remove IDs in local storage. No email, push notification, account, backend or background monitoring exists. Storage errors fall back to session state and are explained in the UI. The one exception is the weekly deadline email: the sign-up form (`src/components/AlertsSignup.tsx`, `src/lib/alerts.ts`) posts an email address straight to Buttondown, which stores it and sends the email; the site itself stores nothing. Replace the `ReminderStore` adapter and adjust the UI wording when implementing real notifications later.

## Data honesty

Every record's `officialUrl` and `sourceLastChecked` are real. Where a provider hasn't published next-cycle dates:

- If real dates exist from a documented previous cycle, they're stored in `previousCycle` and shown only as historical context ("based on last cycle, not confirmed") — never as if they were upcoming.
- Otherwise, `expectedWindow` holds a plain-text note (e.g. "Returning in 2027 · exact dates not yet announced") with no invented date.

`dateConfidence` records which of the two situations applies, and `lib/opportunities.test.ts` includes a critical regression test asserting that a stale date on a watchlist/coming-soon item can never be surfaced as an upcoming one, even if the field is still technically present on the record.

Re-verify every entry against its `officialUrl` periodically — `npm run check-sources` (see above) tells you which ones have likely changed since last time, but a person still checks the official page before anything changes.

**What's automated, and what isn't.** The published site does no scraping and no AI: visitors load a static, hand-reviewed data file, and each listing is a short original summary that links to the organiser's own page — no third-party content is republished. The maintenance tooling *does* fetch pages automatically: once a week, `check-sources` and `discover-opportunities` load each tracked official page and a small set of hub pages, keep their text for comparison, and send changed or new text to Claude (Haiku/Sonnet, via a paid API) to draft updates. That is light, low-frequency scraping. Its output only ever lands as a pull request a person reviews; nothing reaches the site automatically. Where a site blocks the automated browser (e.g. Cloudflare), the text is copied from the maintainer's own browser with them present (see "The weekly run"); CAPTCHAs are never solved automatically. Fonts are self-hosted from npm (`@fontsource`), and the only external scripts on the page are Cloudflare Web Analytics (cookieless page-view counts) and GoatCounter (cookieless counts of page views and of clicks on each listing's official link, recorded as `official/<listing id>`; no personal data). If either is blocked, the site works the same.
