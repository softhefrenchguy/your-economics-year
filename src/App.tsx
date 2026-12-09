import { useEffect, useMemo, useState } from "react";
import { opportunities } from "./data/opportunities";
import type { Opportunity } from "./types/opportunity";
import {
  availableInLondon,
  currentAcademicYear,
  emptyFilters,
  filterOpportunities,
  kindOf,
  kindOptions,
  prioritiseFree,
  withEffectiveStatus,
  type Filters as FilterState,
} from "./lib/opportunities";
import { headline, inTab, numberWord, sections, upcomingSections, type BrowseTab } from "./lib/display";
import { progressStore, readStore } from "./lib/progress";
import { dateNews, seenStore, settleSeen, type Seen } from "./lib/news";
import { resources } from "./data/resources";
import type { Progress, ProgressMap } from "./lib/plan";
import { todayISO } from "./lib/clock";
import { reminderStore } from "./lib/reminders";
import { freshListings, recordVisit, visitStore } from "./lib/fresh";
import { listingIdFromUrl, listingUrl, listingWasPushed, pageTitles, pushPage, replacePage, siteUrl, viewFromLocation, type ViewId } from "./lib/links";
import type { Term } from "./lib/terms";
import { TermSheet } from "./components/TermSheet";
import { ReadListen } from "./components/ReadListen";
import { Icon, type IconName } from "./components/Icon";
import { ListingSections } from "./components/Listing";
import { YearChart } from "./components/YearChart";
import { applyTheme, currentTheme, saveTheme, type Theme } from "./lib/theme";
import { OpportunityDialog } from "./components/OpportunityDialog";
import { YearPlan } from "./components/YearPlan";
import { TeacherPage } from "./components/TeacherPage";
import { AlertsSignup } from "./components/AlertsSignup";
import { HomePage } from "./components/HomePage";
import { GetStarted } from "./components/GetStarted";
import { startStore, wantStore, type StartChoices } from "./lib/start";
import { AboutPage, ContactPage, PrivacyPage } from "./components/InfoPages";
import { SiteFooter } from "./components/SiteFooter";
import { PageLink } from "./components/PageLink";

type View = ViewId;
// The pages in the main menu. The wordmark is the way home on a computer; phones get a Home tab.
const views: { id: View; label: string; icon: IconName }[] = [
  { id: "browse", label: "Opportunities", icon: "search" },
  { id: "year", label: "Your year", icon: "calendar" },
  { id: "read", label: "Read & listen", icon: "headphones" },
  { id: "teachers", label: "Teachers", icon: "mail" },
];
const statuses: { id: BrowseTab; label: string; line: string }[] = [
  { id: "open", label: "Open now", line: "Everything you can apply for, sign up to or turn up to right now, in date order." },
  {
    id: "upcoming",
    label: "Not open yet",
    line: "In the order they open. Where it says “Opens”, the date is confirmed; where it says “not announced yet”, it ran last year and the date shown is last year's.",
  },
];

export default function App() {
  const [view, setView] = useState<View>(() => viewFromLocation(window.location));
  const [status, setStatus] = useState<BrowseTab>("open");
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [newOnly, setNewOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>(() => reminderStore.load());
  const [progress, setProgress] = useState<ProgressMap>(() => progressStore.load());
  const [readProgress, setReadProgress] = useState<ProgressMap>(() => readStore.load());
  const [seen, setSeen] = useState<Seen>(() => seenStore.load());
  // Get started: the answers, and the reading list it begins. Both stay on this device.
  const [choices, setChoices] = useState<StartChoices>(() => startStore.load());
  const [wanted, setWanted] = useState<string[]>(() => wantStore.load());
  // Chrome and Edge offer their own install prompt; we keep it for the button in About.
  const [installPrompt, setInstallPrompt] = useState<{ prompt: () => Promise<void> } | null>(null);
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const [printTerm, setPrintTerm] = useState<Term | null>(null);
  const [toast, setToast] = useState("");
  // Phones only: the chart starts folded away so the listings are on the first screen.
  const [chartOpen, setChartOpen] = useState(false);
  // Phones only: the filters fold behind one button so search and the tabs come first.
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Light or dark: light until the switch is used (see src/lib/theme.ts).
  const [theme, setTheme] = useState<Theme>(currentTheme);
  useEffect(() => applyTheme(theme), [theme]);
  function switchTheme() {
    const next = theme === "dark" ? "light" : "dark";
    saveTheme(next);
    setTheme(next);
  }

  // The one read of "today": statuses are aged against the real date on every visit.
  const today = useMemo(() => todayISO(), []);
  const academicYear = useMemo(() => currentAcademicYear(today), [today]);
  // London-focused: only what a London-based student can do (London, online or UK-wide).
  const live = useMemo(() => withEffectiveStatus(opportunities.filter(availableInLondon), today), [today]);

  // Remembers this visit (two dates, this browser only) to work out what's new since the last one.
  const previousVisit = useMemo(() => {
    const visits = recordVisit(visitStore.load(), today);
    visitStore.save(visits);
    return visits.previous;
  }, [today]);
  const fresh = useMemo(() => freshListings(live, today, previousVisit), [live, today, previousVisit]);

  const isShown = (item: Opportunity) => !newOnly || fresh.ids.has(item.id);
  const filtered = filterOpportunities(live, filters).filter(isShown);
  const results = prioritiseFree(filtered.filter((item) => inTab(item, status)));
  const counts = Object.fromEntries(
    statuses.map((s) => [s.id, filtered.filter((item) => inTab(item, s.id)).length]),
  ) as Record<BrowseTab, number>;
  // Each kind's count with every other filter applied, so the numbers match what a tap shows.
  const kindPool = filterOpportunities(live, { ...filters, kind: null }).filter((item) => isShown(item) && inTab(item, status));
  const kindCount = (kind: string | null) => kindPool.filter((item) => !kind || kindOf(item) === kind).length;
  const freshInTab = live.filter((item) => fresh.ids.has(item.id) && inTab(item, status)).length;
  // The number on the New button, with the other filters and the search applied, like the kinds.
  const freshShown = filterOpportunities(live, filters).filter((item) => fresh.ids.has(item.id) && inTab(item, status)).length;
  // The headline describes the whole tab, so it stays true while filters or a search are on;
  // the line under it says how many are showing.
  const tabTotal = live.filter((item) => inTab(item, status)).length;
  const lead = headline(prioritiseFree(live.filter((item) => inTab(item, status))), status, today);
  const activeStatus = statuses.find((s) => s.id === status)!;
  const savedItems = live.filter((item) => saved.includes(item.id));
  const readDone = resources
    .filter((item) => readProgress[item.id]?.done)
    .sort((a, b) => readProgress[b.id].doneOn.localeCompare(readProgress[a.id].doneOn));
  const news = dateNews(savedItems, seen);
  const filtersOn =
    filters.freeOnly || filters.online || filters.noTeacher || filters.kind !== null || filters.query.trim() !== "" || newOnly;
  // What's switched on, in words, for the folded filter bar on phones (the search box shows itself).
  const kindLabel = kindOptions.find((k) => k.id === filters.kind)?.label;
  const activeFilters = [
    filters.freeOnly && "Free only",
    filters.online && "Can do online",
    filters.noTeacher && "No teacher needed",
    newOnly && "New",
    kindLabel,
  ].filter(Boolean) as string[];
  function clearFilters() {
    setFilters(emptyFilters);
    setNewOnly(false);
  }
  function showNew() {
    setNewOnly(true);
    if (!freshInTab) setStatus(status === "open" ? "upcoming" : "open");
  }

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);
  // A shared link (?listing=<id>) opens that listing; the address follows whatever is open,
  // so it can be copied from the browser too.
  useEffect(() => {
    const id = listingIdFromUrl(window.location.search);
    if (!id) return;
    const item = withEffectiveStatus(opportunities, today).find((entry) => entry.id === id);
    if (item) setSelected(item);
    else {
      replacePage(viewFromLocation(window.location), null);
      setToast("That listing isn't on the site any more. Here's everything that's on now.");
    }
  }, [today]);
  // Back and Forward: show whatever page and listing the address now names.
  useEffect(() => {
    const follow = () => {
      const id = listingIdFromUrl(window.location.search);
      setView(viewFromLocation(window.location));
      setSelected(id ? (withEffectiveStatus(opportunities, today).find((entry) => entry.id === id) ?? null) : null);
    };
    window.addEventListener("popstate", follow);
    return () => window.removeEventListener("popstate", follow);
  }, [today]);
  // An address in the old style (?view=year, #privacy, a bare ?listing=) is rewritten to the page's own.
  useEffect(() => {
    replacePage(viewFromLocation(window.location), listingIdFromUrl(window.location.search));
  }, []);
  // The browser tab is named after the page, or the open listing, so a bookmark or a history
  // entry says what it is.
  useEffect(() => {
    document.title = selected ? `${selected.name} · Your Economics Year` : pageTitles[view];
  }, [selected, view]);
  function openListing(item: Opportunity) {
    setSelected(item);
    pushPage(view, item.id);
  }
  // Opened from inside the site: Back closes it (the popstate handler clears it). Arrived on a
  // shared link: there is nothing of ours to go back to, so just tidy the address.
  function closeListing() {
    if (listingWasPushed()) window.history.back();
    else {
      setSelected(null);
      replacePage(view, null);
    }
  }
  // The termly list: rendered for print only, then the browser's print window (Save as PDF).
  useEffect(() => {
    if (!printTerm) return;
    const title = document.title;
    document.title = `Economics opportunities, ${printTerm.name}`;
    document.documentElement.classList.add("printing-sheet");
    const done = () => setPrintTerm(null);
    window.addEventListener("afterprint", done);
    const timer = window.setTimeout(() => window.print(), 50);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("afterprint", done);
      document.title = title;
      document.documentElement.classList.remove("printing-sheet");
    };
  }, [printTerm]);
  // Remember the dates of anything newly saved, and forget anything unsaved. News stays until
  // "Got it" in Your year.
  useEffect(() => {
    const items = live.filter((item) => saved.includes(item.id));
    setSeen((current) => {
      const next = settleSeen(items, current);
      seenStore.save(next);
      return next;
    });
  }, [live, saved]);
  // Said once per visit (the first render's news), so a student who never opens Your year
  // still hears about it.
  const [firstNews] = useState(news);
  useEffect(() => {
    if (!firstNews.length || listingIdFromUrl(window.location.search)) return;
    setToast(
      firstNews.length === 1
        ? `${firstNews[0].kind === "changed" ? "Dates have changed" : "Dates are out"} for ${firstNews[0].item.name}, which you saved. It's in Your year.`
        : `Dates are out for ${numberWord(firstNews.length).toLowerCase()} things you saved. They're in Your year.`,
    );
  }, [firstNews]);
  function acknowledgeNews() {
    const next = settleSeen(savedItems, seen, true);
    setSeen(next);
    seenStore.save(next);
  }
  useEffect(() => {
    const capture = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as unknown as { prompt: () => Promise<void> });
    };
    const installed = () => setInstallPrompt(null);
    window.addEventListener("beforeinstallprompt", capture);
    window.addEventListener("appinstalled", installed);
    return () => {
      window.removeEventListener("beforeinstallprompt", capture);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);

  function toggleSaved(id: string) {
    const removing = saved.includes(id);
    const next = removing ? saved.filter((item) => item !== id) : [...saved, id];
    const persisted = reminderStore.save(next);
    setSaved(next);
    setToast(
      persisted
        ? removing
          ? "Removed from Your year."
          : "Saved to Your year, on this device. Nothing gets emailed or sent."
        : "This browser won't store your list, so it'll only last until you close the tab.",
    );
  }
  function updateChoices(next: StartChoices) {
    setChoices(next);
    startStore.save(next);
  }
  function toggleWanted(id: string) {
    const next = wanted.includes(id) ? wanted.filter((entry) => entry !== id) : [...wanted, id];
    setWanted(next);
    if (!wantStore.save(next)) setToast("This browser won't store your list, so it'll only last until you close the tab.");
  }
  function go(next: View) {
    setView(next);
    pushPage(next, null);
    window.scrollTo({ top: 0 });
  }
  const install = installPrompt
    ? async () => {
        await installPrompt.prompt();
        setInstallPrompt(null);
      }
    : null;
  const listProps = { today, saved, onOpen: openListing, onSave: toggleSaved };
  function updateProgress(id: string, entry: Progress) {
    const next = { ...progress, [id]: entry };
    setProgress(next);
    if (!progressStore.save(next)) setToast("This browser won't store your notes, so they'll only last until you close the tab.");
  }
  function updateRead(id: string, entry: Progress) {
    const next = { ...readProgress, [id]: entry };
    setReadProgress(next);
    if (!readStore.save(next)) setToast("This browser won't store your notes, so they'll only last until you close the tab.");
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="masthead">
        <div className="masthead-inner">
          <PageLink to="home" onGo={go} className="wordmark">
            Your Economics Year
          </PageLink>
          <nav className="topnav" aria-label="Main">
            {views.map((v) => (
              <PageLink key={v.id} to={v.id} onGo={go} current={view === v.id}>
                {v.label}
                {v.id === "year" && saved.length > 0 && view !== "start" && <span className="count">{saved.length}</span>}
              </PageLink>
            ))}
            <PageLink to="about" onGo={go} current={view === "about"}>
              About
            </PageLink>
          </nav>
          <PageLink to="about" onGo={go} className="about-link" current={view === "about"}>
            About
          </PageLink>
          <button
            className="theme-btn"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            onClick={switchTheme}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={19} />
          </button>
        </div>
      </header>

      <main id="main">
        {view === "home" && <HomePage items={live} today={today} saved={saved} onOpen={openListing} onSave={toggleSaved} onGo={go} />}
        {view === "start" && (
          <GetStarted
            items={live}
            today={today}
            saved={saved}
            wanted={wanted}
            choices={choices}
            onChoices={updateChoices}
            onOpen={openListing}
            onSave={toggleSaved}
            onWant={toggleWanted}
            onGo={go}
          />
        )}
        {view === "about" && <AboutPage onGo={go} onInstall={install} />}
        {view === "privacy" && <PrivacyPage />}
        {view === "contact" && <ContactPage onGo={go} />}

        {view === "browse" && (
          <div className="paper">
            <aside className="lead-col">
              <h1 className="lead-title">
                <mark className="hl">{lead.highlight}</mark>
                {lead.after}
              </h1>
              <p className="lead-sub">
                {filtersOn ? (
                  <>
                    Showing {results.length} of {tabTotal}.{" "}
                    <button className="text-button" onClick={clearFilters}>
                      Show all
                    </button>
                  </>
                ) : (
                  <>{activeStatus.line} Each one links to its official page.</>
                )}
              </p>
              {fresh.ids.size > 0 && !filtersOn && (
                // Counts the tab you're on, like the New button; points to the other tab when this one has none.
                <button className="fresh-note pen" onClick={showNew}>
                  {freshInTab > 0
                    ? `${numberWord(freshInTab)} new ${fresh.sinceVisit ? "since you were last here" : "this week"}`
                    : `${numberWord(fresh.ids.size)} new in ${statuses.find((s) => s.id !== status)!.label}`}{" "}
                  →
                </button>
              )}
              <button className="chart-toggle" aria-expanded={chartOpen} aria-controls="year-chart" onClick={() => setChartOpen(!chartOpen)}>
                {chartOpen ? "Hide the year at a glance" : "See the year at a glance"}
                <Icon name="chevron" size={14} />
              </button>
              <div id="year-chart" className={`chart-wrap ${chartOpen ? "is-open" : ""}`}>
                <YearChart items={live} academicYear={academicYear} today={today} />
              </div>
            </aside>
            <section className="list-col" aria-label={`${activeStatus.label} listings`}>
              <div className="search" role="search">
                <Icon name="search" size={17} />
                <label className="sr-only" htmlFor="search">
                  Search listings
                </label>
                <input
                  id="search"
                  type="search"
                  value={filters.query}
                  placeholder="Search: LSE, essay, Bitcoin…"
                  autoComplete="off"
                  enterKeyHint="search"
                  onChange={(event) => setFilters({ ...filters, query: event.target.value })}
                />
                {filters.query && (
                  <button aria-label="Clear search" onClick={() => setFilters({ ...filters, query: "" })}>
                    <Icon name="close" size={15} />
                  </button>
                )}
              </div>
              <div className={`browse-controls ${filtersOpen ? "filters-open" : ""}`}>
                <div className="list-controls">
                  <nav className="status-tabs" aria-label="When you can act">
                    {statuses.map((s) => (
                      <button key={s.id} aria-pressed={status === s.id} onClick={() => setStatus(s.id)}>
                        {s.label} <span>{counts[s.id]}</span>
                      </button>
                    ))}
                  </nav>
                  <div className="filter-bar">
                    <button
                      className="filter-button"
                      aria-expanded={filtersOpen}
                      aria-controls="filter-toggles filter-kinds"
                      onClick={() => setFiltersOpen(!filtersOpen)}
                    >
                      <Icon name="filter" size={15} /> Filters
                      {activeFilters.length > 0 && <span className="toggle-count"> · {activeFilters.length}</span>}
                    </button>
                    {activeFilters.length > 0 && !filtersOpen && <span className="filter-summary">{activeFilters.join(", ")}</span>}
                    {filtersOn && (
                      <button className="text-button filter-clear" onClick={clearFilters}>
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="toggles" id="filter-toggles" role="group" aria-label="Filters">
                    <button aria-pressed={filters.freeOnly} onClick={() => setFilters({ ...filters, freeOnly: !filters.freeOnly })}>
                      <Icon name={filters.freeOnly ? "check" : "filter"} size={14} />
                      Free only
                    </button>
                    <button aria-pressed={filters.online} onClick={() => setFilters({ ...filters, online: !filters.online })}>
                      <Icon name={filters.online ? "check" : "globe"} size={14} />
                      Can do online
                    </button>
                    <button aria-pressed={filters.noTeacher} onClick={() => setFilters({ ...filters, noTeacher: !filters.noTeacher })}>
                      <Icon name={filters.noTeacher ? "check" : "mail"} size={14} />
                      No teacher needed
                    </button>
                    {(freshShown > 0 || newOnly) && (
                      <button aria-pressed={newOnly} onClick={() => setNewOnly(!newOnly)}>
                        <Icon name={newOnly ? "check" : "spark"} size={14} />
                        New <span className="toggle-count">{freshShown}</span>
                      </button>
                    )}
                  </div>
                </div>
                <div className="kind-chips" id="filter-kinds" role="group" aria-label="Kind of thing">
                  {[{ id: null, label: "Everything" }, ...kindOptions].map((k) => (
                    <button key={k.id ?? "all"} aria-pressed={filters.kind === k.id} onClick={() => setFilters({ ...filters, kind: k.id })}>
                      {k.label} <span>{kindCount(k.id)}</span>
                    </button>
                  ))}
                </div>
              </div>
              <p className="sr-only" role="status">
                {results.length} {results.length === 1 ? "listing" : "listings"} in {activeStatus.label}.
              </p>
              {results.length ? (
                <ListingSections
                  groups={status === "open" ? sections(results, today, "open") : upcomingSections(results, today)}
                  {...listProps}
                  fresh={fresh.ids}
                  jokes={status === "open" && !filtersOn}
                />
              ) : (
                <div className="empty">
                  <h2>
                    Nothing {status === "open" ? "open now" : "coming up"}{" "}
                    {filters.query.trim() ? <>matches “{filters.query.trim()}”</> : "with those filters"}.
                  </h2>
                  <div className="empty-actions">
                    {statuses
                      .filter((s) => s.id !== status && counts[s.id] > 0)
                      .map((s) => (
                        <button key={s.id} className="btn btn-ink" onClick={() => setStatus(s.id)}>
                          {counts[s.id]} in {s.label} <Icon name="arrow" size={15} />
                        </button>
                      ))}
                    {filtersOn && (
                      <button className="btn btn-plain" onClick={clearFilters}>
                        Clear filters
                      </button>
                    )}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {view === "year" && (
          <YearPlan
            items={savedItems}
            all={live}
            today={today}
            progress={progress}
            onProgress={updateProgress}
            readDone={readDone}
            readProgress={readProgress}
            onReadProgress={updateRead}
            news={news}
            onAcknowledge={acknowledgeNews}
            onOpen={openListing}
            onSave={toggleSaved}
            onRemove={toggleSaved}
            onBrowse={() => go("browse")}
            onRead={() => go("read")}
            onToast={setToast}
          />
        )}

        {view === "read" && (
          <ReadListen progress={readProgress} today={today} onProgress={updateRead} wanted={wanted} onWant={toggleWanted} />
        )}

        {view === "teachers" && <TeacherPage opportunities={live} today={today} onPrint={setPrintTerm} />}

        <AlertsSignup />

        <SiteFooter today={today} onGo={go} />
      </main>

      <nav className="tabbar" aria-label="Main">
        <PageLink to="home" onGo={go} current={view === "home"}>
          <Icon name="home" size={21} />
          <span>Home</span>
        </PageLink>
        {views.map((v) => (
          <PageLink key={v.id} to={v.id} onGo={go} current={view === v.id}>
            <Icon name={v.icon} size={21} />
            <span>{v.id === "browse" ? "Browse" : v.label}</span>
            {v.id === "year" && saved.length > 0 && view !== "start" && <span className="dot">{saved.length}</span>}
          </PageLink>
        ))}
      </nav>

      {selected && (
        <OpportunityDialog
          item={selected}
          link={listingUrl(selected.id)}
          today={today}
          saved={saved.includes(selected.id)}
          onSave={toggleSaved}
          onClose={closeListing}
        />
      )}
      {printTerm && <TermSheet items={live} term={printTerm} today={today} siteUrl={siteUrl()} />}

      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div className="toast">
            <Icon name="check" size={18} />
            <p>{toast}</p>
            <button aria-label="Dismiss" onClick={() => setToast("")}>
              <Icon name="close" size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
