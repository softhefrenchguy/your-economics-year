import { useEffect, useMemo, useState } from "react";
import { opportunities } from "./data/opportunities";
import type { Opportunity } from "./types/opportunity";
import { availableInLondon, withEffectiveStatus } from "./lib/opportunities";
import { numberWord } from "./lib/display";
import { progressStore, readStore } from "./lib/progress";
import { dateNews, seenStore, settleSeen, type Seen } from "./lib/news";
import { resources } from "./data/resources";
import type { Progress, ProgressMap } from "./lib/plan";
import { todayISO } from "./lib/clock";
import { reminderStore } from "./lib/reminders";
import { freshListings, recordVisit, visitStore } from "./lib/fresh";
import { isOldReadPage, listingIdFromUrl, listingUrl, listingWasPushed, pageTitles, pushPage, replacePage, siteUrl, viewFromLocation, type ViewId } from "./lib/links";
import type { Term } from "./lib/terms";
import { TermSheet } from "./components/TermSheet";
import { Explore } from "./components/Explore";
import type { ExploreTab } from "./lib/explore";
import { Icon, type IconName } from "./components/Icon";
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
  { id: "browse", label: "Explore", icon: "search" },
  { id: "year", label: "My plan", icon: "calendar" },
  { id: "teachers", label: "Teachers", icon: "mail" },
];

export default function App() {
  const [view, setView] = useState<View>(() => viewFromLocation(window.location));
  // The old Read & listen address opens Explore on the books.
  const [startTab] = useState<ExploreTab>(() => (isOldReadPage(window.location) ? "book" : "all"));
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
  // London-focused: only what a London-based student can do (London, online or UK-wide).
  const live = useMemo(() => withEffectiveStatus(opportunities.filter(availableInLondon), today), [today]);

  // Remembers this visit (two dates, this browser only) to work out what's new since the last one.
  const previousVisit = useMemo(() => {
    const visits = recordVisit(visitStore.load(), today);
    visitStore.save(visits);
    return visits.previous;
  }, [today]);
  const fresh = useMemo(() => freshListings(live, today, previousVisit), [live, today, previousVisit]);

  const savedItems = live.filter((item) => saved.includes(item.id));
  const readDone = resources
    .filter((item) => readProgress[item.id]?.done)
    .sort((a, b) => readProgress[b.id].doneOn.localeCompare(readProgress[a.id].doneOn));
  const news = dateNews(savedItems, seen);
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
  // "Got it" in My plan.
  useEffect(() => {
    const items = live.filter((item) => saved.includes(item.id));
    setSeen((current) => {
      const next = settleSeen(items, current);
      seenStore.save(next);
      return next;
    });
  }, [live, saved]);
  // Said once per visit (the first render's news), so a student who never opens My plan
  // still hears about it.
  const [firstNews] = useState(news);
  useEffect(() => {
    if (!firstNews.length || listingIdFromUrl(window.location.search)) return;
    setToast(
      firstNews.length === 1
        ? `${firstNews[0].kind === "changed" ? "Dates have changed" : "Dates are out"} for ${firstNews[0].item.name}, which you saved. It's in My plan.`
        : `Dates are out for ${numberWord(firstNews.length).toLowerCase()} things you saved. They're in My plan.`,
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
          ? "Removed from My plan."
          : "Saved to My plan, on this device. Nothing gets emailed or sent."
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
          <Explore
            items={live}
            today={today}
            fresh={fresh.ids}
            sinceVisit={fresh.sinceVisit}
            saved={saved}
            wanted={wanted}
            readProgress={readProgress}
            choices={choices}
            startTab={startTab}
            onChoices={updateChoices}
            onOpen={openListing}
            onSave={toggleSaved}
            onWant={toggleWanted}
            onReadProgress={updateRead}
            onGo={go}
          />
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
            onToast={setToast}
            wanted={wanted}
            onWant={toggleWanted}
            choices={choices}
          />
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
            <span>{v.label}</span>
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
