import { useState } from "react";
import type { Opportunity } from "../types/opportunity";
import { resources } from "../data/resources";
import type { Progress, ProgressMap } from "../lib/plan";
import {
  emptyFilters,
  filterOpportunities,
  kindOf,
  kindOptions,
  placeOptions,
  prioritiseFree,
  type Filters,
  type Place,
} from "../lib/opportunities";
import { inTab, numberWord, sections, upcomingSections, type BrowseTab } from "../lib/display";
import { forYouPicks, freeSoon, matchesResource, readKinds, readSampler, type ExploreTab } from "../lib/explore";
import { interests, type StartChoices } from "../lib/start";
import type { ViewId } from "../lib/links";
import { Icon } from "./Icon";
import { Listing, ListingSections } from "./Listing";
import { KindSection, ResourceCard, resourceKinds } from "./ReadListen";
import { PageLink } from "./PageLink";

const statuses: { id: BrowseTab; label: string }[] = [
  { id: "open", label: "Open now" },
  { id: "upcoming", label: "Opening later" },
];

// Explore: everything on the site in one place. Things to do (talks, competitions, courses, work)
// with a filter column, and books, podcasts and sites under their own tabs. When nothing is
// filtered it opens with the next free things, then "For you" from the Get started answers.
export function Explore({
  items,
  today,
  fresh,
  sinceVisit,
  saved,
  wanted,
  readProgress,
  choices,
  startTab,
  onChoices,
  onOpen,
  onSave,
  onWant,
  onReadProgress,
  onGo,
}: {
  items: Opportunity[];
  today: string;
  fresh: Set<string>;
  sinceVisit: boolean;
  saved: string[];
  wanted: string[];
  readProgress: ProgressMap;
  choices: StartChoices;
  startTab: ExploreTab;
  onChoices: (choices: StartChoices) => void;
  onOpen: (item: Opportunity) => void;
  onSave: (id: string) => void;
  onWant: (id: string) => void;
  onReadProgress: (id: string, entry: Progress) => void;
  onGo: (view: ViewId) => void;
}) {
  const [tab, setTab] = useState<ExploreTab>(startTab);
  const [status, setStatus] = useState<BrowseTab>("open");
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [newOnly, setNewOnly] = useState(false);
  // Phones: the filter column is a sheet that slides up.
  const [sheetOpen, setSheetOpen] = useState(false);
  const track = { progress: readProgress, today, onProgress: onReadProgress, wanted, onWant };

  const doing = tab === "all" || tab === "do";
  const query = filters.query.trim();
  const isShown = (item: Opportunity) => !newOnly || fresh.has(item.id);
  const filtered = filterOpportunities(items, filters).filter(isShown);
  const results = prioritiseFree(filtered.filter((item) => inTab(item, status)));
  const statusCount = (id: BrowseTab) => filtered.filter((item) => inTab(item, id)).length;
  // Each option's count with the other filters on, so a number says what a tap would show.
  const countWith = (change: Partial<Filters>, keepNew = true) =>
    filterOpportunities(items, { ...filters, ...change }).filter((item) => (keepNew ? isShown(item) : true) && inTab(item, status)).length;
  const kindPool = filterOpportunities(items, { ...filters, kind: null }).filter((item) => isShown(item) && inTab(item, status));
  const freshShown = filterOpportunities(items, filters).filter((item) => fresh.has(item.id) && inTab(item, status)).length;
  const freshInTab = items.filter((item) => fresh.has(item.id) && inTab(item, status)).length;

  // Where: all three ticked is the same as none, and is stored as none.
  const placeOn = (place: Place) => !filters.places.length || filters.places.includes(place);
  function togglePlace(place: Place) {
    const current = filters.places.length ? filters.places : placeOptions.map((option) => option.id);
    const next = current.includes(place) ? current.filter((entry) => entry !== place) : [...current, place];
    setFilters({ ...filters, places: next.length === placeOptions.length ? [] : next });
  }

  const activeFilters = [
    filters.places.length > 0 && placeOptions.filter((option) => filters.places.includes(option.id)).map((option) => option.label.replace("Open to the whole UK", "Whole UK")).join(" + "),
    filters.freeOnly && "Free only",
    filters.online && "Can do online",
    filters.noTeacher && "No teacher needed",
    newOnly && "New",
    kindOptions.find((k) => k.id === filters.kind)?.label,
  ].filter(Boolean) as string[];
  const filtersOn = activeFilters.length > 0 || query !== "";
  function clearFilters() {
    setFilters({ ...emptyFilters, query: filters.query });
    setNewOnly(false);
  }
  function showNew() {
    setNewOnly(true);
    if (!freshInTab) setStatus(status === "open" ? "upcoming" : "open");
  }
  function seeLater() {
    setStatus("upcoming");
    window.scrollTo({ top: 0 });
  }

  // The picks only show on the plain list: once anything is filtered or searched, it's just results.
  const plain = !filtersOn && status === "open";
  const forYou = status === "open" && !query ? forYouPicks(results, choices) : [];
  const picked = new Set(forYou.map((item) => item.id));
  const strip = plain ? freeSoon(results, today, picked) : [];
  const shownAbove = new Set([...picked, ...strip.map((item) => item.id)]);
  const rest = results.filter((item) => !shownAbove.has(item.id));
  const later = plain ? prioritiseFree(filtered.filter((item) => inTab(item, "upcoming"))) : [];
  const laterFirst = upcomingSections(later, today).flatMap((section) => section.items).slice(0, 2);
  const reads = tab === "all" ? (query ? resources.filter((item) => matchesResource(item, query)) : plain ? readSampler(resources) : []) : [];

  const readTab = tab === "all" || tab === "do" ? null : tab;
  const readTotal = (tab: ExploreTab) => (tab === "all" || tab === "do" ? 0 : resources.filter((item) => readKinds[tab].includes(item.kind)).length);
  const doCount = items.filter((item) => inTab(item, "open") || inTab(item, "upcoming")).length;
  const tabs: { id: ExploreTab; label: string; count: number }[] = [
    { id: "all", label: "Everything", count: doCount + resources.length },
    { id: "do", label: "Things to do", count: doCount },
    { id: "book", label: "Books", count: readTotal("book") },
    { id: "podcast", label: "Podcasts", count: readTotal("podcast") },
    { id: "learn", label: "Courses & websites", count: readTotal("learn") },
  ];

  const check = (on: boolean, label: string, count: number | null, onChange: () => void, radio = false) => (
    <label className={`ex-opt ${radio ? "is-radio" : ""}`}>
      <input type={radio ? "radio" : "checkbox"} name={radio ? "ex-when" : undefined} checked={on} onChange={onChange} />
      <span className="ex-box" aria-hidden="true" />
      <span className="ex-label">{label}</span>
      {count !== null && <span className="ex-count">{count}</span>}
    </label>
  );

  return (
    <div className="explore">
      <div className="ex-head">
        <h1 className="page-title">Explore</h1>
        <p className="page-intro">
          Talks, competitions, courses, books and podcasts for Year 12 economics, in date order. Each one links to its
          official page.
        </p>
        {fresh.size > 0 && !filtersOn && doing && (
          <button className="fresh-note pen ex-fresh" onClick={showNew}>
            {freshInTab > 0
              ? `${numberWord(freshInTab)} new ${sinceVisit ? "since you were last here" : "this week"}`
              : `${numberWord(fresh.size)} new in ${statuses.find((s) => s.id !== status)!.label}`}{" "}
            →
          </button>
        )}
        <div className="search" role="search">
          <Icon name="search" size={17} />
          <label className="sr-only" htmlFor="search">
            Search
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
      </div>

      <nav className="ex-tabs" aria-label="What to show">
        {tabs.map((t) => (
          <button key={t.id} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
            <span>{t.count}</span>
          </button>
        ))}
      </nav>

      {readTab ? (
        <div className="page-list ex-reads-page">
          {resourceKinds
            .filter((kind) => readKinds[readTab].includes(kind.id))
            .map((kind) => {
              const found = query ? resources.filter((item) => item.kind === kind.id && matchesResource(item, query)) : null;
              return found ? (
                <section className="list-section" key={kind.id}>
                  <header className="section-head">
                    <h2>{kind.label}</h2>
                    <span>{found.length ? `${found.length} match “${query}”` : `nothing matches “${query}”`}</span>
                  </header>
                  <div className="resource-grid">
                    {found.map((item) => (
                      <ResourceCard key={item.id} item={item} track={track} />
                    ))}
                  </div>
                </section>
              ) : (
                <KindSection key={kind.id} kind={kind} full track={track} />
              );
            })}
        </div>
      ) : (
        <>
          <div className="ex-bar">
            <button className="ex-filter-btn" aria-expanded={sheetOpen} aria-controls="ex-filters" onClick={() => setSheetOpen(true)}>
              <Icon name="filter" size={15} /> Filters{activeFilters.length > 0 && <> · {activeFilters.length}</>}
            </button>
            <span className="ex-summary">
              {statuses.find((s) => s.id === status)!.label}
              {activeFilters.length > 0 && <>, {activeFilters.join(", ")}</>}
            </span>
            {filtersOn && (
              <button className="text-button" onClick={() => (activeFilters.length ? clearFilters() : setFilters({ ...filters, query: "" }))}>
                Clear
              </button>
            )}
          </div>

          <div className="ex-grid">
            {sheetOpen && <div className="ex-shade" onClick={() => setSheetOpen(false)} aria-hidden="true" />}
            <aside className={`ex-side ${sheetOpen ? "is-open" : ""}`} id="ex-filters" aria-label="Filters">
              <div className="ex-side-top">
                <h2>Filters</h2>
                {activeFilters.length > 0 && (
                  <button className="text-button" onClick={clearFilters}>
                    Clear all
                  </button>
                )}
              </div>
              <fieldset>
                <legend>Where</legend>
                {placeOptions.map((place) =>
                  check(placeOn(place.id), place.label, countWith({ places: [place.id] }), () => togglePlace(place.id)),
                )}
                <p className="ex-note">More places soon. We're adding regions one at a time.</p>
              </fieldset>
              <fieldset>
                <legend>When</legend>
                {statuses.map((s) => check(status === s.id, s.label, statusCount(s.id), () => setStatus(s.id), true))}
              </fieldset>
              <fieldset>
                <legend>Cost</legend>
                {check(filters.freeOnly, "Free only", countWith({ freeOnly: true }), () => setFilters({ ...filters, freeOnly: !filters.freeOnly }))}
              </fieldset>
              <fieldset>
                <legend>Kind</legend>
                {kindOptions.map((kind) =>
                  check(
                    filters.kind === kind.id,
                    kind.label,
                    kindPool.filter((item) => kindOf(item) === kind.id).length,
                    () => setFilters({ ...filters, kind: filters.kind === kind.id ? null : kind.id }),
                  ),
                )}
              </fieldset>
              <fieldset>
                <legend>More</legend>
                {check(filters.online, "Can do online", countWith({ online: true }), () => setFilters({ ...filters, online: !filters.online }))}
                {check(filters.noTeacher, "No teacher needed", countWith({ noTeacher: true }), () =>
                  setFilters({ ...filters, noTeacher: !filters.noTeacher }),
                )}
                {(freshShown > 0 || newOnly) && check(newOnly, "New", freshShown, () => setNewOnly(!newOnly))}
              </fieldset>
              <button className="btn btn-ink btn-big ex-sheet-done" onClick={() => setSheetOpen(false)}>
                Show {results.length} {results.length === 1 ? "result" : "results"}
              </button>
            </aside>

            <div className="ex-main">
              <p className="sr-only" role="status">
                {results.length} {results.length === 1 ? "listing" : "listings"} {status === "open" ? "open now" : "opening later"}.
              </p>

              {strip.length > 0 && (
                <section className="ex-strip" aria-labelledby="ex-strip-title">
                  <div className="ex-strip-head">
                    <h2 id="ex-strip-title">Free and coming up soon</h2>
                    <span className="pen">our pick, by date</span>
                  </div>
                  <div className="ex-strip-row">
                    {strip.map((item) => (
                      <Listing key={item.id} item={item} today={today} saved={saved.includes(item.id)} onOpen={onOpen} onSave={onSave} />
                    ))}
                  </div>
                </section>
              )}

              {status === "open" && !query && (
                <section className="ex-sec" aria-labelledby="ex-foryou">
                  <header className="section-head">
                    <h2 id="ex-foryou">For you</h2>
                    {forYou.length > 0 && <span>{forYou.length} open now</span>}
                  </header>
                  {choices.interests.length ? (
                    <>
                      <div className="ex-because">
                        Because you picked
                        {interests
                          .filter((interest) => choices.interests.includes(interest.id))
                          .map((interest) => (
                            <button
                              key={interest.id}
                              className="chip"
                              aria-label={`Stop using ${interest.label}`}
                              onClick={() => onChoices({ ...choices, interests: choices.interests.filter((id) => id !== interest.id) })}
                            >
                              {interest.label} <Icon name="close" size={12} />
                            </button>
                          ))}
                        <PageLink to="start" onGo={onGo} className="ex-change">
                          Change
                        </PageLink>
                      </div>
                      {forYou.length ? (
                        forYou.map((item) => (
                          <Listing key={item.id} item={item} today={today} saved={saved.includes(item.id)} isNew={fresh.has(item.id)} onOpen={onOpen} onSave={onSave} />
                        ))
                      ) : (
                        <p className="ex-none">Nothing open right now matches what you picked{filtersOn ? " with these filters" : ""}. Everything else is below.</p>
                      )}
                    </>
                  ) : (
                    <div className="ex-ask">
                      <p>
                        <strong>Want the ones that fit you first?</strong> Tell us what you're into. It takes half a minute and
                        stays on this device.
                      </p>
                      <PageLink to="start" onGo={onGo} className="btn btn-ink">
                        Get started <Icon name="arrow" size={15} />
                      </PageLink>
                    </div>
                  )}
                </section>
              )}

              {reads.length > 0 && !query && (
                <section className="ex-sec" aria-labelledby="ex-reads">
                  <header className="section-head">
                    <h2 id="ex-reads">For the weeks when nothing's on</h2>
                    <span>{resources.length} books, podcasts and sites</span>
                  </header>
                  <div className="resource-grid ex-reads">
                    {reads.map((item) => (
                      <ResourceCard key={item.id} item={item} track={track} />
                    ))}
                  </div>
                  <button className="text-button ex-more" onClick={() => setTab("book")}>
                    See all the books and podcasts →
                  </button>
                </section>
              )}

              {rest.length > 0 ? (
                <section className="ex-sec" aria-labelledby="ex-rest">
                  {(forYou.length > 0 || strip.length > 0) && (
                    <header className="section-head ex-rest-head">
                      <h2 id="ex-rest">More to explore</h2>
                      <span>{rest.length} more {status === "open" ? "open now" : "opening later"}</span>
                    </header>
                  )}
                  <ListingSections
                    groups={status === "open" ? sections(rest, today, "open") : upcomingSections(rest, today)}
                    today={today}
                    saved={saved}
                    fresh={fresh}
                    onOpen={onOpen}
                    onSave={onSave}
                    jokes={plain}
                  />
                </section>
              ) : (
                results.length === 0 && (
                  <div className="empty">
                    <h2>
                      Nothing {status === "open" ? "open now" : "opening later"} {query ? <>matches “{query}”</> : "with those filters"}.
                    </h2>
                    <div className="empty-actions">
                      {statuses
                        .filter((s) => s.id !== status && statusCount(s.id) > 0)
                        .map((s) => (
                          <button key={s.id} className="btn btn-ink" onClick={() => setStatus(s.id)}>
                            {statusCount(s.id)} {s.label.toLowerCase()} <Icon name="arrow" size={15} />
                          </button>
                        ))}
                      {activeFilters.length > 0 && (
                        <button className="btn btn-plain" onClick={clearFilters}>
                          Clear filters
                        </button>
                      )}
                    </div>
                  </div>
                )
              )}

              {query && tab === "all" && (
                <section className="ex-sec" aria-labelledby="ex-read-results">
                  <header className="section-head">
                    <h2 id="ex-read-results">Books, podcasts and sites</h2>
                    <span>{reads.length ? `${reads.length} match “${query}”` : `nothing matches “${query}”`}</span>
                  </header>
                  {reads.length > 0 && (
                    <div className="resource-grid">
                      {reads.map((item) => (
                        <ResourceCard key={item.id} item={item} track={track} />
                      ))}
                    </div>
                  )}
                </section>
              )}

              {laterFirst.length > 0 && (
                <section className="ex-sec" aria-labelledby="ex-later">
                  <header className="section-head">
                    <h2 id="ex-later">Opening later</h2>
                    <span>{later.length}</span>
                  </header>
                  {laterFirst.map((item) => (
                    <Listing key={item.id} item={item} today={today} saved={saved.includes(item.id)} isNew={fresh.has(item.id)} onOpen={onOpen} onSave={onSave} />
                  ))}
                  <button className="text-button ex-more" onClick={seeLater}>
                    See all {later.length} opening later →
                  </button>
                </section>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
