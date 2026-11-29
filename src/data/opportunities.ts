import type { Opportunity } from "../types/opportunity";

// VERIFIED SEED DATA — real providers, checked against primary sources.
// Every record carries its own officialUrl and sourceLastChecked; nothing here is fictional.
// Where a provider hasn't published next-cycle dates, we show either real dates from a
// documented previous cycle (dateConfidence: "previous-cycle") or a plain-text expectation
// with no invented date (dateConfidence: "expected"). See types/opportunity.ts.
//
// REFERENCE_DATE is when this whole seed set was last verified against its sources — a data
// provenance fact, not "today". The app derives "today" and each item's live status from the
// real clock (see lib/clock.ts and lib/opportunities.ts effectiveStatus), so this constant
// never needs bumping just because time has passed — only when the data itself is re-checked.
export const REFERENCE_DATE = "2026-09-16";

const base: Opportunity = {
  id: "",
  slug: "",
  name: "",
  provider: "",
  type: "Taster / event",
  subjects: ["Economics"],
  topics: ["Economics"],
  yearGroups: ["Year 12"],
  minAge: 16,
  maxAge: 17,
  location: "UK-wide",
  deliveryMode: "online",
  ukWide: true,
  costType: "free",
  costAmount: null,
  financialSupport: null,
  applicationsOpen: null,
  applicationDeadline: null,
  eventStart: null,
  eventEnd: null,
  status: "open",
  recurring: true,
  expectedWindow: null,
  previousCycle: null,
  eligibilitySummary: "UK Year 12 students, aged 16–17",
  eligibilityDetails:
    "Check the official page for the exact eligibility criteria before applying — requirements can change between cycles.",
  description: "",
  whyRelevant: "",
  officialUrl: "",
  sourceLastChecked: REFERENCE_DATE,
  requiresSchoolNomination: false,
  requiresTeacher: false,
  wideningParticipation: false,
  dateConfidence: "confirmed",
};

function entry(id: string, fields: Partial<Opportunity>): Opportunity {
  return { ...base, id, slug: id, ...fields };
}

export const opportunities: Opportunity[] = [
  entry("lse-pathways-banking-finance", {
    sourceLastChecked: "2026-11-22",
    addedOn: "2026-09-16",
    timeNeeded: "18 months, alongside school",
    name: "Pathways to Banking and Finance",
    provider: "London School of Economics / Sutton Trust",
    type: "University programme",
    subjects: ["Economics", "Finance"],
    topics: ["Economics", "Finance", "Banking"],
    yearGroups: ["Year 12", "Year 13"],
    location: "London",
    deliveryMode: "hybrid",
    ukWide: false,
    costType: "free",
    applicationsOpen: "2026-09-01",
    applicationDeadline: "2026-10-19",
    status: "open",
    recurring: true,
    expectedWindow:
      "LSE says dates for the next cohort will be added to its page by summer 2027; you can register interest with the Sutton Trust before then.",
    eligibilitySummary:
      "Year 12 students within roughly 90 minutes' commute of LSE who meet the programme's academic and widening-participation criteria.",
    eligibilityDetails:
      "Uses LSE/Sutton Trust academic and widening-participation criteria; you must live within about 90 minutes of the LSE campus in London. Confirm the current criteria on the official page before applying.",
    description:
      "An 18-month programme beginning in Year 12 exploring university study and careers in banking and finance, running from December in Year 12 through April in Year 13, mixing online sessions with in-person events at LSE.",
    whyRelevant:
      "Strong fit for students interested in economics, finance and banking who want sustained exposure beyond the A-level curriculum.",
    officialUrl:
      "https://www.lse.ac.uk/study-at-lse/undergraduate/widening-participation/activities/pathways-to-banking-and-finance-london-years-12-13",
    wideningParticipation: true,
    dateConfidence: "confirmed",
    featured: true,
  }),

  entry("birkbeck-migration-economics", {
    addedOn: "2026-09-16",
    timeNeeded: "1–2 hours",
    name: "Migration: Economic Problem or Economic Opportunity?",
    provider: "Birkbeck, University of London",
    type: "Taster / event",
    subjects: ["Economics", "International Development", "Social Sciences"],
    topics: ["Economics", "Labour Economics", "International Economics"],
    yearGroups: ["Year 12", "Year 13"],
    location: "London",
    deliveryMode: "in-person",
    ukWide: false,
    costType: "free",
    eventStart: "2026-09-30",
    eventEnd: "2026-09-30",
    status: "open",
    recurring: false,
    eligibilitySummary:
      "Open to Year 12, Year 13 and anyone considering undergraduate study in 2027 or 2028.",
    eligibilityDetails:
      "This BSc Economics taster is open to Year 12 and Year 13 students, and to anyone considering starting an undergraduate degree in 2027 or 2028. No teacher registration is required.",
    description:
      "A BSc Economics taster exploring whether migration harms low-wage workers, its wider economic effects, economic models, data and natural experiments.",
    whyRelevant:
      "A very accessible example of university-level applied economics using a major real-world policy question.",
    officialUrl:
      "https://www.london.ac.uk/study/taster-courses-schools/migration-economic-problem-economic-opportunity-bk30472",
    dateConfidence: "confirmed",
    featured: true,
  }),

  entry("dauphine-preuni-economics-management", {
    addedOn: "2026-09-16",
    timeNeeded: "3 days",
    sourceLastChecked: "2026-11-08",
    costAmount: 275,
    name: "Dauphine-PSL Pre-Uni Camp — Economics & Management",
    provider: "Dauphine-PSL London",
    type: "University programme",
    subjects: ["Economics", "Management"],
    topics: ["Economics", "Business", "International Economics"],
    yearGroups: ["Year 11", "Year 12", "Year 13", "Gap year"],
    minAge: 16,
    maxAge: undefined,
    location: "London",
    deliveryMode: "in-person",
    ukWide: false,
    costType: "paid",
    eventStart: "2026-10-27",
    eventEnd: "2026-10-29",
    status: "open",
    recurring: true,
    eligibilitySummary:
      "Students aged 16+ in Years 11–13, IB students approaching their final years, and gap-year students.",
    eligibilityDetails:
      "Open to students aged 16 and over in Years 11–13, final-year IB students, and gap-year students considering university applications.",
    description:
      "A three-day pre-university programme introducing Economics and Management through workshops, activities and lectures.",
    whyRelevant:
      "Structured exposure to microeconomics, macroeconomics, globalisation and management at pre-university level.",
    officialUrl: "https://london.dauphine.psl.eu/programmes/pre-uni-camps",
    dateConfidence: "confirmed",
  }),

  entry("yse-launch", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "several weeks, in a team",
    name: "LAUNCH",
    provider: "Young Social Entrepreneurs",
    type: "Business & entrepreneurship",
    subjects: ["Economics", "Business"],
    topics: ["Business", "Entrepreneurship", "Economics"],
    yearGroups: ["Year 12"],
    location: "UK-wide",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "unknown",
    status: "open",
    recurring: true,
    expectedWindow: "Sign-ups for the 2027 competition are open now; no deadline is published yet.",
    eligibilitySummary: "UK Year 12 students working in teams of 2–5.",
    eligibilityDetails:
      "Open to UK Year 12 students who form teams of two to five. No school nomination is required to register a team.",
    description:
      "Teams develop a social enterprise responding to a London borough challenge, create a professional business plan and brand, and can pitch to judges in a Dragon's Den-style final.",
    whyRelevant:
      "Useful for students interested in entrepreneurship, incentives, costs, viability and applying economic thinking to real problems.",
    officialUrl: "https://yseuk.org/launch/",
    dateConfidence: "confirmed",
  }),

  entry("fcdo-next-generation-economics", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "a few evenings",
    name: "FCDO Next Generation Economics Competition",
    provider: "Foreign, Commonwealth & Development Office",
    type: "Essay competition",
    subjects: ["Economics"],
    topics: ["Economics", "Public Policy", "International Economics", "Development Economics"],
    yearGroups: ["Secondary school", "Sixth form"],
    minAge: 14,
    maxAge: 18,
    location: "UK-wide",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    status: "coming-soon",
    recurring: true,
    expectedWindow:
      "Returning in 2027 · FCDO says details will appear on gov.uk, but no opening or closing date is announced yet",
    previousCycle: {
      label: "2026 cycle",
      applicationDeadline: "2026-06-28",
      notes:
        "Students wrote a concise economics letter; 2026 questions covered creative destruction, protectionism, women's economic participation and sustainable development. Prizes: £350 winner, £200 runner-up, £100 each for shortlisted entrants; the top 8 were offered a fully funded FCDO/LSE visit and the top 25 received an economics book.",
    },
    eligibilitySummary:
      "The 2026 competition was open to students aged 14–18 studying at secondary-school level in the UK, including sixth form, home education and British international schools.",
    eligibilityDetails:
      "2026 eligibility covered students aged 14–18 at UK secondary level, including sixth form, home education and British international schools. Confirm eligibility again once the 2027 competition is announced.",
    description:
      "Students write a concise economics letter addressing a major economic challenge, judged by FCDO and academic economists.",
    whyRelevant:
      "One of the strongest directly relevant opportunities for applying economic concepts, evidence and policy analysis outside the classroom.",
    officialUrl: "https://www.gov.uk/guidance/fcdo-next-generation-economics-competition",
    dateConfidence: "previous-cycle",
    featured: true,
  }),

  entry("cambridge-economics-challenge", {
    addedOn: "2026-09-16",
    timeNeeded: "a 75-minute paper",
    sourceLastChecked: "2026-11-17",
    eventEnd: "2027-06-22",
    eventStart: "2027-06-01",
    applicationDeadline: "2027-05-31",
    applicationsOpen: "2026-09-02",
    name: "Cambridge Economics Challenge",
    provider: "Cambridge Economics Challenge",
    type: "Competition",
    subjects: ["Economics"],
    topics: ["Economics", "Data", "Public Policy"],
    yearGroups: ["Year 12"],
    location: "UK-wide",
    deliveryMode: "in-person",
    ukWide: true,
    costType: "free",
    status: "open",
    recurring: true,
    previousCycle: {
      label: "2025–26 cycle",
      applicationsOpen: "2025-09-01",
      applicationDeadline: "2026-05-29",
      eventStart: "2026-06-02",
      eventEnd: "2026-06-18",
      notes:
        "Teacher registration opened 1 September 2025; the written paper window ran 2–18 June 2026. Top performers could be invited to a fully funded residential camp at Cambridge's Faculty of Economics.",
    },
    eligibilitySummary:
      "UK Year 12 / Lower Sixth students studying A-level Economics or equivalent — entered by your school, not individually.",
    eligibilityDetails:
      "A 75-minute written Economics paper set by Cambridge economists, entered through the school's Economics department — individual students cannot register themselves.",
    description:
      "A 75-minute written Economics paper set by Cambridge economists, focused on economic reasoning, data interpretation and policy choices rather than syllabus recall.",
    whyRelevant:
      "Directly tests the sort of applied reasoning students encounter when moving beyond A-level Economics.",
    teacherPitch:
      "Free to enter and low-effort to run — registering your school and finding an exam slot is the whole commitment. It gives your strongest Year 12 economists a genuine Cambridge-set challenge, and top performers can be invited to a fully funded residential at Cambridge's Faculty of Economics.",
    officialUrl: "https://www.cecl6.com/",
    requiresSchoolNomination: true,
    requiresTeacher: true,
    dateConfidence: "confirmed",
    featured: true,
  }),

  entry("oxford-econsoc-essay", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "a few weeks of writing",
    name: "Oxford Economics Society Sixth Form Essay Competition",
    provider: "Oxford Economics Society",
    type: "Essay competition",
    subjects: ["Economics"],
    topics: ["Economics", "Finance"],
    yearGroups: ["Sixth form"],
    location: "Online",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      notes:
        "2026 questions included 'Why is the UK economy particularly exposed to oil shocks?', 'Should the CMA be more lenient when clearing mergers?' and 'Have we learnt the right lessons from the 2008 Financial Crisis?'. Prizes: £100 winner, £50 each for two finalists.",
    },
    eligibilitySummary: "Sixth-form students.",
    description:
      "Students submit an economics essay responding to one of several questions spanning macroeconomics, microeconomics and interdisciplinary issues.",
    whyRelevant:
      "Encourages independent research, economic reasoning and persuasive analytical writing beyond the school curriculum.",
    officialUrl: "https://oxfordeconsoc.org/essay-competition",
    dateConfidence: "previous-cycle",
  }),

  entry("lsesu-economics-essay", {
    addedOn: "2026-09-16",
    timeNeeded: "a few weeks of writing",
    sourceLastChecked: "2026-11-22",
    name: "LSESU Economics Society Annual Essay Competition",
    provider: "LSESU Economics Society",
    type: "Essay competition",
    subjects: ["Economics"],
    topics: ["Economics", "Public Policy"],
    yearGroups: ["Year 12 equivalent"],
    location: "Online",
    deliveryMode: "online",
    costType: "free",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      applicationDeadline: "2026-09-01",
      notes:
        "Global submissions were accepted; the recommended level corresponds to students who have just completed the penultimate year of secondary school — Year 12 in the UK.",
    },
    eligibilitySummary:
      "Global entries welcome; aimed at students at a level corresponding to UK Year 12.",
    description:
      "Annual essay competition focused on contemporary economic issues and policy questions.",
    whyRelevant:
      "Gives students a reason to research an economic issue independently and develop university-relevant analytical writing.",
    officialUrl: "https://lsesueconsoc.org/competitions/",
    dateConfidence: "previous-cycle",
  }),

  entry("iea-monetary-policy-essay", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "a few weeks of writing",
    name: "Monetary Policy Essay Prize",
    provider: "IEA / Institute of International Monetary Research / Vinson Centre",
    type: "Essay competition",
    subjects: ["Economics"],
    topics: ["Economics", "Monetary Policy"],
    yearGroups: ["Sixth form"],
    location: "UK-wide",
    deliveryMode: "hybrid",
    costType: "free",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      applicationDeadline: "2026-08-31",
      eventStart: "2026-10-19",
      eventEnd: "2026-12-01",
      notes:
        "2,500-word maximum essay. Sixth-form semi-final held 19 October 2026, final 1 December 2026. Sixth-form prizes: £1,500 first, £750 each for two runners-up. International entries were accepted, but finalists needed to attend later stages in person.",
    },
    eligibilitySummary:
      "Separate sixth-form category; international entries accepted, but finalists attend later stages in person.",
    description: "A substantial economics essay competition focused on monetary-policy questions.",
    whyRelevant:
      "Particularly useful for students interested in inflation, monetary economics, central banking and macroeconomic policy.",
    officialUrl: "https://iea.org.uk/Monetary-Policy-Essay-Prize",
    dateConfidence: "previous-cycle",
  }),

  entry("iea-budget-challenge", {
    addedOn: "2026-09-16",
    timeNeeded: "several weeks, in a team",
    name: "The Budget Challenge",
    provider: "Institute of Economic Affairs",
    type: "Competition",
    subjects: ["Economics"],
    topics: ["Economics", "Fiscal Policy", "Public Policy"],
    yearGroups: ["Sixth form"],
    location: "UK-wide",
    deliveryMode: "in-person",
    ukWide: true,
    costType: "free",
    applicationDeadline: "2027-01-29",
    eventStart: "2027-02",
    eventEnd: "2027-04",
    status: "open",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      applicationDeadline: "2026-01-30",
      eventStart: "2026-02",
      eventEnd: "2026-03",
      notes:
        "Submission deadline was Friday 30 January 2026; semi-finals ran in February 2026 at the Vinson Centre, University of Buckingham, and the final in March 2026 at the IEA in London (exact semi-final/final days not published). Winning team prize: £1,000 total (£500 to the school, £500 shared among the team).",
    },
    eligibilitySummary: "Open to students attending a sixth form or equivalent institution in the UK.",
    description:
      "Teams develop and defend an economic budget; strong teams progress to semi-finals and a final where they present proposals and answer judges' questions.",
    whyRelevant:
      "Applies economics directly to fiscal policy, trade-offs, research, analysis and argument.",
    teacherPitch:
      "Free to enter, and the IEA runs the semi-finals and final — your role is nominating a team and finding them research time. The £1,000 prize (split between school and team) is a genuine incentive, and it gives students a structured project outside the syllabus.",
    officialUrl: "https://iea.org.uk/the-budget-challenge/",
    requiresSchoolNomination: true,
    requiresTeacher: true,
    sourceLastChecked: "2026-11-17",
    dateConfidence: "confirmed",
  }),

  entry("soas-y12-outreach-summer-school", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "5 days",
    name: "SOAS Year 12 Outreach Summer School — Thriving Futures",
    provider: "SOAS University of London",
    type: "Summer school",
    subjects: ["Economics", "Finance", "Global Development"],
    topics: ["Economics", "Finance", "Development Economics"],
    yearGroups: ["Year 12"],
    location: "London",
    deliveryMode: "in-person",
    costType: "free",
    financialSupport:
      "Travel costs may be covered for eligible students outside the London Oyster 16+ travel zones.",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      applicationDeadline: "2026-04-24",
      eventStart: "2026-07-13",
      eventEnd: "2026-07-17",
    },
    eligibilitySummary:
      "2026 programme was for Year 12 students at state schools and colleges, prioritising widening-participation criteria.",
    description:
      "Five-day university outreach summer school including lectures, debates, study-skills sessions, university guidance and a group project.",
    whyRelevant:
      "The Thriving Futures pathway directly combines Economics, Finance and Global Development.",
    officialUrl: "https://www.soas.ac.uk/about/event/soas-year-12-outreach-summer-school-2026",
    wideningParticipation: true,
    dateConfidence: "previous-cycle",
  }),

  entry("ucl-management-summer-school", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "a week",
    name: "UCL School of Management Non-Residential Summer School",
    provider: "UCL School of Management",
    type: "Summer school",
    subjects: ["Business", "Management"],
    topics: ["Business", "Entrepreneurship"],
    yearGroups: ["Year 12"],
    location: "London",
    deliveryMode: "in-person",
    costType: "free",
    financialSupport: "2026 programme reimbursed travel costs and provided lunch.",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      eventStart: "2026-07-27",
      eventEnd: "2026-07-31",
      notes: "A follow-on work-experience week was offered to some selected students in 2026.",
    },
    eligibilitySummary:
      "2026 event was for Year 12 students at state schools or colleges in Greater London, with widening-participation selection criteria.",
    description:
      "Week-long programme where students work in teams on a real business challenge with UCL academics and student ambassadors.",
    whyRelevant:
      "More business-focused than pure Economics, but useful for students interested in firms, management, innovation and applied commercial decision-making.",
    officialUrl:
      "https://www.ucl.ac.uk/engage/events/2026/jul/ucl-school-management-non-residential-summer-school-2026",
    wideningParticipation: true,
    dateConfidence: "previous-cycle",
  }),

  entry("christs-cambridge-summer-school", {
    sourceLastChecked: "2026-11-22",
    addedOn: "2026-09-16",
    name: "Experience Christ's Summer School",
    provider: "Christ's College, University of Cambridge",
    type: "Summer school",
    subjects: ["Economics", "Law", "Politics", "Social Sciences"],
    topics: ["Economics"],
    yearGroups: ["Year 12"],
    location: "Cambridge",
    deliveryMode: "in-person",
    costType: "free",
    financialSupport: "2026 programme included meals, accommodation and travel expenses.",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      applicationDeadline: "2026-06-12",
      eventStart: "2026-08-26",
      eventEnd: "2026-08-28",
    },
    eligibilitySummary:
      "2026 programme targeted Year 12 students at state schools, with additional eligibility criteria.",
    description:
      "Residential Cambridge summer school providing academic sessions and experience of college/university life; one 2026 strand covered Economics.",
    whyRelevant:
      "An opportunity to experience academically demanding university study alongside an Economics strand.",
    officialUrl: "https://www.undergraduate.study.cam.ac.uk/events/experience-christs-summer-schools",
    wideningParticipation: true,
    dateConfidence: "previous-cycle",
  }),

  entry("royal-holloway-economics-work-experience", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    name: "Work Experience @RHULECON",
    provider: "Royal Holloway Department of Economics",
    type: "Work experience",
    topics: ["Economics", "Data"],
    yearGroups: ["Sixth form"],
    location: "London",
    deliveryMode: "in-person",
    costType: "unknown",
    status: "watchlist",
    recurring: true,
    expectedWindow:
      "Royal Holloway says it offers this each summer to a limited number of A-level students — exact 2027 dates not yet announced.",
    eligibilitySummary: "A-level students; places are limited each summer.",
    description:
      "Academic Economics work experience designed to develop data analysis, quantitative research, critical thinking and communication skills.",
    whyRelevant:
      "Unusually direct Economics work experience rather than generic finance or business experience.",
    officialUrl:
      "https://www.royalholloway.ac.uk/research-and-education/subjects/economics/department-of-economics-activity-hub/connect-with-us/",
    dateConfidence: "expected",
  }),

  entry("royal-holloway-data-bootcamp", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "a week",
    name: "Economics Data Boot Camp",
    provider: "Royal Holloway Department of Economics",
    type: "University programme",
    topics: ["Economics", "Data"],
    yearGroups: ["School students"],
    deliveryMode: "hybrid",
    costType: "unknown",
    status: "watchlist",
    recurring: true,
    expectedWindow:
      "Royal Holloway invites up to 25 students to this bootcamp; the next cycle and exact eligibility aren't announced yet.",
    eligibilitySummary: "Up to 25 students per cohort; check official page for exact eligibility.",
    description:
      "Week-long event mixing on-site and online activity, introducing Python and showing how modern data analytics are applied to real-world projects.",
    whyRelevant:
      "Economics degrees are increasingly quantitative — this exposes students to data analysis and coding in an Economics context.",
    officialUrl:
      "https://www.royalholloway.ac.uk/research-and-education/subjects/economics/department-of-economics-activity-hub/connect-with-us/",
    dateConfidence: "expected",
  }),

  entry("royal-holloway-economics-ai", {
    addedOn: "2026-09-16",
    timeNeeded: "a day",
    sourceLastChecked: "2026-11-17",
    name: "Economics of AI Insight Day",
    provider: "Royal Holloway Department of Economics",
    type: "Taster / event",
    topics: ["Economics", "AI", "Data"],
    yearGroups: ["Year 12"],
    location: "London",
    deliveryMode: "in-person",
    costType: "free",
    status: "watchlist",
    recurring: true,
    expectedWindow:
      "Aimed at Year 12 A-level students interested in Economics, AI and Data Science — next date not yet announced.",
    eligibilitySummary: "Year 12 A-level students interested in Economics, AI and Data Science.",
    description:
      "University Economics sessions, case studies and industry perspectives showing how AI and data science affect economics, policy and finance.",
    whyRelevant:
      "A strong interdisciplinary opportunity for Economics applicants interested in quantitative economics, fintech or policy.",
    officialUrl:
      "https://www.royalholloway.ac.uk/research-and-education/subjects/economics/department-of-economics-activity-hub/economics-of-ai-insight-day/",
    dateConfidence: "expected",
  }),

  entry("aon-discover-finance-city-edition", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "3 days",
    name: "Aon Work Insight Programme",
    provider: "Aon",
    type: "Work experience",
    subjects: ["Finance"],
    topics: ["Finance", "Professional Services"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: 16,
    maxAge: 19,
    location: "London",
    deliveryMode: "in-person",
    costType: "free",
    status: "watchlist",
    recurring: true,
    expectedWindow:
      "Aon runs Work Insight sessions roughly three times a year (February half term, summer term, October half term), applied for through a rotating job-portal listing rather than one fixed page. One 2026 session (branded 'Discover Finance: City Edition') had a 10 June 2026 deadline for a 7 July event — but with three sessions a year on a rotating link, that single example isn't a reliable 'usually around this time' pattern for the next one. No specific next application link or deadline is currently confirmed.",
    eligibilitySummary:
      "For Year 12 and 13 students aged 16–19 at state-funded schools or colleges; selection prioritises areas with high free-school-meal rates and lower socio-economic backgrounds.",
    eligibilityDetails:
      "A three-day in-person work-experience programme with panel discussions from Aon colleagues on career pathways and project work on real workplace challenges, for Year 12/13 students at state-funded schools or colleges.",
    description:
      "A structured, three-day work-experience programme with Aon, including finance-sector-themed sessions, aimed at Year 12/13 students from state-funded schools.",
    whyRelevant:
      "Useful for Economics students who want to explore how Economics and Finance relate to professional careers.",
    officialUrl: "https://www.aon.com/careers/early-careers/uk/workinsight",
    dateConfidence: "expected",
  }),

  entry("gs-money-markets-risk", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    name: "Understanding Money, Markets and Risk",
    provider: "Goldman Sachs / LSEG Foundation / Founders4Schools",
    type: "Mentoring / development",
    subjects: ["Finance", "Economics"],
    topics: ["Finance", "Markets", "Risk"],
    yearGroups: ["Year 12"],
    location: "UK-wide",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "free",
    status: "watchlist",
    recurring: false,
    expectedWindow:
      "Newly launched in 2026 — no confirmed route to enter a future cohort yet.",
    eligibilitySummary: "Launched in 2026 for Year 12 students across the UK, entered via participating schools.",
    description:
      "Financial education programme combining learning modules, mentoring and a simulated stock-picking competition using a virtual portfolio. Top-performing schools can be recognised at a London Stock Exchange Market Close ceremony and Goldman Sachs Insight Day.",
    whyRelevant:
      "Provides practical exposure to markets, risk, investment concepts and financial reasoning.",
    teacherPitch:
      "Free, and the learning modules, mentoring and competition structure are all supplied by Goldman Sachs/LSEG — your department doesn't need to build activities from scratch. Recognition at a London Stock Exchange ceremony is a real profile-raiser for the school if your students do well.",
    officialUrl:
      "https://www.goldmansachs.com/worldwide/united-kingdom/press-releases/2026/gs-lseg-foundation-launch-financial-education-initiative",
    requiresSchoolNomination: true,
    requiresTeacher: true,
    dateConfidence: "expected",
  }),

  entry("city-st-georges-economics-taster", {
    sourceLastChecked: "2026-11-22",
    addedOn: "2026-09-16",
    timeNeeded: "2 hours",
    name: "A Taste of Economics at City St George's",
    provider: "City St George's, University of London",
    type: "Taster / event",
    topics: ["Economics", "Finance", "Data"],
    yearGroups: ["Year 12"],
    location: "London",
    deliveryMode: "in-person",
    costType: "free",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      eventStart: "2026-07-07",
      eventEnd: "2026-07-07",
    },
    eligibilitySummary: "2026 event was exclusively for Year 12 students.",
    description:
      "Two-hour university Economics taster covering Economics as a discipline, degree study and related careers.",
    whyRelevant:
      "A very low-commitment way for a Year 12 student to experience university Economics before applying.",
    officialUrl:
      "https://london.ac.uk/ways-study/study-campus-london/university-taster-courses",
    dateConfidence: "previous-cycle",
  }),

  entry("lse-explore-economic-history", {
    sourceLastChecked: "2026-11-22",
    addedOn: "2026-09-16",
    name: "LSE Explore Extra — Economic History",
    provider: "London School of Economics",
    type: "Taster / event",
    subjects: ["Economic History", "Economics", "History"],
    topics: ["Economic History", "Economics"],
    yearGroups: ["Year 12"],
    location: "London",
    deliveryMode: "in-person",
    costType: "free",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      eventStart: "2026-06-03",
      eventEnd: "2026-06-03",
    },
    eligibilitySummary: "Designed for Year 12 students.",
    description:
      "Academic subject taster allowing Year 12 students to experience university-level study.",
    whyRelevant:
      "Useful for Economics applicants interested in economic history and understanding economic questions in historical context.",
    officialUrl: "https://london.ac.uk/ways-study/study-campus-london/university-taster-courses",
    dateConfidence: "previous-cycle",
  }),

  entry("res-annual-public-lecture-2026", {
    addedOn: "2026-09-16",
    timeNeeded: "1–2 hours",
    name: "RES Annual Public Lecture 2026 — Is Economics broken?",
    provider: "Royal Economic Society / Discover Economics",
    type: "Taster / event",
    topics: ["Economics"],
    yearGroups: ["Sixth form"],
    location: "Online",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    eventStart: "2026-11-03",
    eventEnd: "2026-11-03",
    status: "open",
    recurring: true,
    eligibilitySummary:
      "Principally aimed at sixth form students; in-person places at Kingston University are closed, but the livestream is open to all.",
    eligibilityDetails:
      "Established in 2001, this annual lecture lets school students hear a leading economist present their research — this year, Dharshini David OBE (BBC News) on 'Is Economics broken?'. In-person registration is closed; join via the livestream.",
    description:
      "A livestreamed public lecture from a leading economics commentator, aimed at sixth form students exploring the subject.",
    whyRelevant:
      "A free, low-commitment way to hear a professional economist discuss real debates in the field — good material for wider reading and personal statements.",
    officialUrl: "https://www.discovereconomics.co.uk/events/res-annual-public-lecture-2026",
    dateConfidence: "confirmed",
  }),

  entry("frontier-economics-apprenticeship-evening", {
    addedOn: "2026-09-16",
    timeNeeded: "one evening",
    sourceLastChecked: "2026-11-08",
    name: "Economic Apprenticeships at Frontier — Open Evening",
    provider: "Frontier Economics / Discover Economics",
    type: "Taster / event",
    topics: ["Economics", "Professional Services"],
    yearGroups: ["Sixth form"],
    location: "London",
    deliveryMode: "in-person",
    costType: "free",
    eventStart: "2026-11-02",
    eventEnd: "2026-11-02",
    status: "closed",
    recurring: false,
    eligibilitySummary:
      "Aimed at sixth form students considering an economics apprenticeship route; exact age/year eligibility isn't stated on the event page — check before booking.",
    eligibilityDetails:
      "An informal open evening about Frontier Economics' Level 6 Economic Apprenticeship, with current apprentice analysts, a Frontier director and a Discover Economics representative.",
    description:
      "Learn about starting a career in economics through an apprenticeship — earning a degree while working — direct from current apprentices and a Frontier director.",
    whyRelevant:
      "Useful for students weighing an apprenticeship route into economics against the traditional university path.",
    officialUrl: "https://www.discovereconomics.co.uk/events/economic-apprenticeships-at-frontier-open-evening",
    dateConfidence: "confirmed",
  }),

  entry("young-enterprise-company-programme", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "12 weeks to a school year",
    name: "Company Programme",
    provider: "Young Enterprise",
    type: "Business & entrepreneurship",
    subjects: ["Business", "Economics"],
    topics: ["Business", "Entrepreneurship"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: 13,
    maxAge: 19,
    location: "UK-wide",
    deliveryMode: "in-person",
    ukWide: true,
    costType: "paid",
    financialSupport:
      "£560 per student company for state schools, or £2,500 for independent schools. The school pays, not each student.",
    status: "open",
    recurring: true,
    expectedWindow:
      "Rolling enrollment — your school can register at any point and run it from 12 weeks up to a full academic year.",
    eligibilitySummary:
      "Runs through your school, which registers and pays a per-company fee (published as £560 for state schools, £2,500 for independent schools) — there's no direct individual sign-up.",
    eligibilityDetails:
      "Students form a real student company, making decisions on funding, roles, products and finances, often supported by a business volunteer. Your school registers your class or group via Young Enterprise's Company Connect platform.",
    description:
      "Students set up and run a real student company from scratch — sourcing start-up capital, choosing director roles, launching a product or service and managing company finances.",
    whyRelevant:
      "Directly applies economic thinking — incentives, costs, pricing, cash flow — to a real business you help run, not a simulation.",
    teacherPitch:
      "The fee (£560 state / £2,500 independent, per company) buys a term-to-year-long enterprise project that largely runs itself, with the platform, structure and an optional business volunteer supplied by Young Enterprise. A strong option for widening what your department offers beyond exam content, and it can run flexibly around your timetable.",
    officialUrl: "https://www.young-enterprise.org.uk/what-we-do/programmes/company-programme",
    requiresTeacher: true,
    dateConfidence: "confirmed",
  }),

  entry("bristol-discover-economics-taster", {
    sourceLastChecked: "2026-11-22",
    addedOn: "2026-09-16",
    timeNeeded: "1 hour, in school",
    name: "Discover Economics in-school taster session",
    provider: "University of Bristol, School of Economics",
    type: "Taster / event",
    topics: ["Economics"],
    yearGroups: ["Year 12"],
    location: "South West England (schools visited in person, by arrangement)",
    deliveryMode: "in-person",
    ukWide: false,
    costType: "free",
    status: "open",
    recurring: true,
    expectedWindow:
      "Rolling — a one-hour in-school session your teacher can book at any point in the academic year, subject to availability.",
    eligibilitySummary:
      "For Year 12 (and Year 10) students not currently studying Economics; a teacher requests the session — students can't book it directly.",
    eligibilityDetails:
      "A one-hour taster delivered in your school by University of Bristol economics students, covering topics like the cost-of-living crisis and inequality alongside degree, apprenticeship and career routes into Economics.",
    description:
      "A one-off, in-school Economics taster session for students not currently studying the subject, delivered by current Bristol economics students.",
    whyRelevant:
      "A no-commitment way to sample Economics content without travelling anywhere — good for students unsure whether to explore the subject further.",
    teacherPitch:
      "Free, and Bristol's own students deliver the entire session in your classroom — no prep, materials or cost on your side. Aimed at students not yet studying Economics, so it's a useful recruiting tool for your A-level options evening or GCSE cohort.",
    officialUrl: "https://www.bristol.ac.uk/economics/widening-participation-and-outreach/",
    requiresTeacher: true,
    dateConfidence: "confirmed",
  }),

  entry("nuffield-research-placements", {
    addedOn: "2026-09-16",
    timeNeeded: "1–2 weeks over the summer",
    name: "STEM Research Placements (formerly Nuffield Research Placements)",
    provider: "STEM Learning",
    type: "Work experience",
    topics: ["Economics", "Data"],
    yearGroups: ["Year 12"],
    minAge: 16,
    location: "UK-wide (placement hosted locally to you)",
    deliveryMode: "in-person",
    ukWide: true,
    costType: "free",
    financialSupport: "Free to take part, with support towards expenses such as travel.",
    applicationsOpen: "2026-10-20",
    applicationDeadline: "2027-04-19",
    status: "open",
    recurring: true,
    eligibilitySummary:
      "Year 12, aged 16+, at a UK state school or college, studying at least one relevant A-level (Economics counts), plus one widening-participation criterion (e.g. free school meals, first in family to go to university, or household income under £40,000).",
    eligibilityDetails:
      "You need at least 5 GCSEs at grade 5 or above, including maths, a science and English (or another humanities subject), and to be studying one or more A-levels (or equivalent) in science, technology, engineering, economics, geography, psychology, computing, statistics or maths. You must also meet at least one of: lived in local authority care, a young carer, household income below £40,000 before tax, free school meals at any point in the last six years, a 16–19 bursary or similar, or first in your immediate family to go into higher education. You need to be free for 1–2 consecutive weeks in July and/or August 2027. Check the full criteria on the official page before applying.",
    description:
      "A free summer placement after Year 12: 1–2 weeks working on an independent project with support from STEM professionals, in settings from university labs and research centres to offices. Applications for summer 2027 opened on 20 October 2026 and close on 19 April 2027.",
    whyRelevant:
      "Genuine independent research experience, and Economics A-level counts as a relevant subject: a strong, concrete example for a personal statement.",
    officialUrl: "https://www.stem.org.uk/stem-research-placements-for-students",
    sourceLastChecked: "2026-11-22",
    wideningParticipation: true,
    dateConfidence: "confirmed",
  }),

  entry("young-economist-of-the-year", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "a few evenings",
    name: "Young Economist of the Year",
    provider: "Royal Economic Society / KPMG UK",
    type: "Essay competition",
    topics: ["Economics", "Public Policy"],
    yearGroups: ["Year 10", "Year 11", "Year 12", "Year 13"],
    location: "UK-wide",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "free",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      applicationDeadline: "2026-06-29",
      notes:
        "Individual or team entries (2–5 students) responded to one of five assigned topics analysing a contemporary economic problem, as a max 1,000-word written blog or a media entry (video/podcast up to 5 minutes, or a slide deck). That cycle's shortlist and October 2026 final are already in motion and closed to new entrants — they're not a preview of the 2027 cycle. Open to Years 10–13 in England/Wales, Years 11–14 in Northern Ireland, or S3–S6 in Scotland — no prior economics study required.",
    },
    eligibilitySummary:
      "Years 10–13 (England/Wales), Years 11–14 (NI), or S3–S6 (Scotland); no prior economics study required.",
    description:
      "Students analyse a contemporary economic problem facing the UK or the world and submit an original response as a short written or media entry.",
    whyRelevant:
      "A broader, lower-barrier entry point than the more academic essay prizes — open to students who haven't studied Economics yet, and rewards original thinking over technical depth.",
    officialUrl: "https://www.discovereconomics.co.uk/young-economist-of-the-year-2026",
    dateConfidence: "previous-cycle",
  }),

  entry("discover-economics-boe-economists-bristol", {
    addedOn: "2026-09-16",
    timeNeeded: "1–2 hours",
    sourceLastChecked: "2026-11-15",
    name: "Discover Economics with Bank of England Economists",
    provider: "Discover Economics / Bank of England",
    type: "Taster / event",
    topics: ["Economics", "Monetary Policy", "Public Policy"],
    yearGroups: ["Year 12"],
    location: "Bristol",
    deliveryMode: "in-person",
    costType: "free",
    eventStart: "2026-11-13",
    eventEnd: "2026-11-13",
    status: "closed",
    recurring: false,
    eligibilitySummary: "For current GCSE and A-level students.",
    eligibilityDetails:
      "Bank of England economists Jack Leslie and Rupal Patel discuss their book 'Money, the Inside Story', covering inflation, the cost-of-living crisis and the future of money, followed by facilitated student discussions on the UK economy, energy, demographics, AI and higher education.",
    description:
      "An in-person talk and discussion with Bank of England economists on inflation, the cost-of-living crisis and monetary policy, aimed at GCSE and A-level students.",
    whyRelevant:
      "A rare chance to hear directly from working Bank of England economists on the policy questions behind the headlines — strong material for wider reading and personal statements.",
    officialUrl:
      "https://www.discovereconomics.co.uk/events/discover-economics-with-bank-of-england-economists-rupal-patel-and-jack-leslie",
    dateConfidence: "confirmed",
  }),

  entry("lse-monetary-policy-musalem-2026", {
    addedOn: "2026-09-16",
    timeNeeded: "1–2 hours",
    sourceLastChecked: "2026-11-08",
    name: "In Conversation with Alberto Musalem, President of the Federal Reserve Bank of St. Louis",
    provider: "London School of Economics",
    type: "Taster / event",
    topics: ["Economics", "Monetary Policy"],
    yearGroups: ["Sixth form"],
    location: "London",
    deliveryMode: "hybrid",
    costType: "free",
    eventStart: "2026-09-29",
    eventEnd: "2026-09-29",
    status: "closed",
    recurring: false,
    eligibilitySummary:
      "Open to the public with a free ticket; not tailored for school groups specifically, but no age restriction is stated.",
    eligibilityDetails:
      "A free public LSE event, in-person (campus venue confirmed to ticket holders) or via livestream on LSE Live. Requires a ticket to attend; a recording is later posted to LSE's YouTube channel.",
    description:
      "Alberto Musalem, President of the Federal Reserve Bank of St. Louis, discusses monetary policy and recent economic trends with Ricardo Reis, LSE's A. W. Phillips Professor of Economics.",
    whyRelevant:
      "About as close to a primary source on real-world monetary policy as a student can get — a sitting central bank president in direct conversation with an academic economist.",
    officialUrl: "https://www.lse.ac.uk/events/monetary-policy",
    dateConfidence: "confirmed",
  }),

  entry("lse-cop32-african-climate-economics-2026", {
    addedOn: "2026-09-16",
    timeNeeded: "1–2 hours",
    sourceLastChecked: "2026-11-08",
    name: "The Road to COP32: An African Agenda for Climate Action and Economic Development",
    provider: "London School of Economics",
    type: "Taster / event",
    topics: ["Economics", "Development Economics", "Public Policy"],
    yearGroups: ["Sixth form"],
    location: "London",
    deliveryMode: "hybrid",
    costType: "free",
    eventStart: "2026-09-23",
    eventEnd: "2026-09-23",
    status: "closed",
    recurring: false,
    eligibilitySummary: "Open to the public, free, no ticket purchase required; not tailored for school groups specifically.",
    eligibilityDetails:
      "A free public LSE event, in-person (Old Theatre, Old Building) or via livestream on LSE Live, part of LSE Environment Week. Live captions are available on the livestream.",
    description:
      "A panel — chaired by Lord Nicholas Stern, with speakers including Dr Vera Songwe — on how Africa can shape the global climate agenda ahead of COP32, and the gap between climate finance commitments and the investment needed for resilient economic growth.",
    whyRelevant:
      "A real-world application of development and environmental economics debate, directly relevant to A-level topics on development, climate policy and economic growth.",
    officialUrl: "https://www.lse.ac.uk/events/african-agenda-for-climate-action",
    dateConfidence: "confirmed",
  }),

  entry("kings-entrepreneurship-essay-competition", {
    sourceLastChecked: "2026-11-17",
    addedOn: "2026-09-16",
    timeNeeded: "a few weeks of writing",
    name: "King's Entrepreneurship Lab Essay Competition",
    provider: "King's Entrepreneurship Lab (E-Lab), King's College Cambridge",
    type: "Essay competition",
    subjects: ["Business", "Economics"],
    topics: ["Business", "Entrepreneurship"],
    yearGroups: ["Year 11", "Year 12", "Year 13"],
    location: "Online / global submission",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    status: "watchlist",
    recurring: true,
    previousCycle: {
      label: "2026 cycle",
      applicationsOpen: "2026-04-02",
      applicationDeadline: "2026-08-05",
      notes:
        "A roughly 1,000-word essay (minimum 850) responding to one of four prompts on entrepreneurship — no economics study required. Winner £1,500, two runners-up £750 each; prize ceremony December 2026 at King's College, Cambridge.",
    },
    eligibilitySummary:
      "UK-based students in Years 11–13 (England/Wales), S4–S6 (Scotland) or Years 12–14 (Northern Ireland); no subject requirements.",
    description:
      "An annual essay competition run by King's College Cambridge's Entrepreneurship Lab, exploring entrepreneurial thinking, failure, responsibility and constraints.",
    whyRelevant:
      "Applies economic thinking about incentives, risk and decision-making to entrepreneurship specifically, and is judged by a Cambridge college rather than a generic essay mill.",
    officialUrl: "https://www.kingselab.org/essay-competition",
    dateConfidence: "previous-cycle",
  }),

  entry("sidgwick-prize-economics", {
    addedOn: "2026-09-16",
    timeNeeded: "a few weeks of writing",
    sourceLastChecked: "2026-11-17",
    applicationDeadline: "2027-06-30",
    applicationsOpen: "2026-09-19",
    name: "The Sidgwick Prize — Economics",
    provider: "The Sidgwick Prize",
    type: "Essay competition",
    topics: ["Economics"],
    yearGroups: ["Secondary school", "Sixth form"],
    minAge: 13,
    maxAge: 18,
    location: "Online / global submission",
    deliveryMode: "online",
    ukWide: true,
    costType: "paid",
    costAmount: 12,
    status: "open",
    recurring: true,
    previousCycle: {
      label: "2025–26 cycle",
      applicationsOpen: "2025-10-01",
      applicationDeadline: "2026-06-30",
      notes:
        "£12 standard entry fee (£20 for late entries, accepted until 15 July 2026), one fee per essay, up to 2,000 words in one of eight disciplines including Economics. Every entry receives written feedback from academic specialists, including University of Cambridge faculty. Discipline winners get £100 plus 75% off a summer course; the overall winner gets £100 and a fully-funded place on a residential course.",
    },
    eligibilitySummary: "Any student aged 13–18 on the submission date, from any country.",
    description:
      "An international essay competition across eight academic disciplines, including Economics. Write up to 2,000 words on one of four 2027 economics questions: whether AI could drive growth of 30% a year, whether cheap, capable AI could make comparative advantage stop applying, whether cryptocurrency is an antidote to excessive public debt, and whether a promised interest-rate cut far in the future does more than a near-term one.",
    whyRelevant:
      "Every entrant gets individual written feedback from an academic specialist — unusual among essay competitions, and useful independent of whether you place.",
    officialUrl: "https://www.sidgwickprize.com/",
    dateConfidence: "confirmed",
  }),
  entry("lse-stone-centre-for-wealth-inequality-and-entrepreneurship", {
    addedOn: "2026-11-03",
    timeNeeded: "1–2 hours",
    name: "How should we tax the wealthy?",
    provider: "LSE (Stone Centre for Wealth Inequality and Entrepreneurship)",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Fiscal Policy",
      "Public Policy"
    ],
    yearGroups: [
      "Year 12"
    ],
    minAge: null,
    maxAge: null,
    location: "LSE campus, London (and online)",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "free",
    eventStart: "2026-11-17",
    eventEnd: "2026-11-17",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public; no specific eligibility restrictions stated",
    eligibilityDetails: "Open to the public; no specific eligibility restrictions stated",
    description: "A public talk at LSE launching the new Stone Centre for Wealth Inequality and Entrepreneurship, where leading economists and a tax barrister debate how governments should design taxes on wealth and capital without discouraging entrepreneurship and investment.",
    whyRelevant: "If you're interested in how economics informs real policy debates, this event lets you hear top economists (including Gabriel Zucman, a leading wealth inequality researcher) and a tax law expert discuss one of the most contested questions in public finance: how to tax wealth fairly without harming growth. It's a chance to see academic economic research directly connected to live political debate.",
    officialUrl: "https://www.lse.ac.uk/events/how-should-we-tax-the-wealthy",
    sourceLastChecked: "2026-11-03",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-financial-markets-group-fmg-from-values-to-impact-what-c", {
    addedOn: "2026-11-03",
    timeNeeded: "1–2 hours",
    name: "From values to impact: what can sustainable investing achieve?",
    provider: "LSE Financial Markets Group (FMG)",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Finance",
      "Public Policy",
      "Markets"
    ],
    yearGroups: [
      "Year 12"
    ],
    minAge: null,
    maxAge: null,
    location: "Sheikh Zayed Theatre, Cheng Kin Ku Building, LSE, London",
    deliveryMode: "in-person",
    ukWide: false,
    costType: "free",
    eventStart: "2026-11-12",
    eventEnd: "2026-11-12",
    status: "open",
    recurring: true,
    eligibilitySummary: "Open to the public; no specific eligibility restrictions stated.",
    eligibilityDetails: "The event is listed as an open public event hosted by LSE; no age, academic level or institutional restrictions are mentioned.",
    description: "A public lecture at LSE given by Professor Augustin Landier (HEC Paris) exploring whether private finance can achieve genuine social and environmental impact, and where public policy is still needed. The talk covers sustainable investing strategies such as divestment, engagement, and conditional financing, drawing on economic theory and experimental evidence.",
    whyRelevant: "If you're interested in how finance, ethics and public policy intersect, this talk offers a chance to hear cutting-edge research on sustainable investing directly from an expert economist, and to see how economic theory is applied to real debates about corporate responsibility and investor behaviour.",
    officialUrl: "https://www.lse.ac.uk/events/open/from-values-to-impact-what-can-sustainable-investing-achieve",
    sourceLastChecked: "2026-11-03",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-economica-structural-change-and-development-economica-ph", {
    addedOn: "2026-11-03",
    timeNeeded: "1–2 hours",
    name: "Structural change and development (Economica Phillips Lecture)",
    provider: "LSE (Economica)",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Development Economics",
      "International Economics"
    ],
    yearGroups: [
      "Year 12"
    ],
    minAge: null,
    maxAge: null,
    location: "LSE campus, London / online via LSE Live",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "free",
    eventStart: "2026-11-12",
    eventEnd: "2026-11-12",
    status: "open",
    recurring: true,
    eligibilitySummary: "Open to the public, no specific eligibility requirements stated.",
    eligibilityDetails: "The event is a public lecture open to anyone who registers, either in-person or online; no age or academic restrictions mentioned.",
    description: "A free public lecture hosted by LSE's Economica journal, delivered by Princeton economist Richard Rogerson, exploring how structural change—shifts in the balance between agriculture, manufacturing and services—relates to economic development, using China and India as contrasting case studies.",
    whyRelevant: "If you're curious about how economies develop and why some countries industrialise while others don't, this lecture offers a chance to hear cutting-edge research from a leading macroeconomist, directly relevant to development economics topics in A-level Economics.",
    officialUrl: "https://www.lse.ac.uk/events/structural-change-and-development",
    sourceLastChecked: "2026-11-03",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-the-ralph-miliband-programme-anti-fascist-economics-in-d", {
    addedOn: "2026-11-03",
    timeNeeded: "1–2 hours",
    name: "Anti-fascist economics: In Defence of Affordability, Dignity and Democracy",
    provider: "LSE - The Ralph Miliband Programme",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Public Policy",
      "Fiscal Policy"
    ],
    yearGroups: [
      "Year 12"
    ],
    minAge: null,
    maxAge: null,
    location: "Old Theatre, Old Building, LSE, Houghton Street, London WC2A 2AE",
    deliveryMode: "in-person",
    ukWide: false,
    costType: "free",
    eventStart: "2026-11-24",
    eventEnd: "2026-11-24",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to all, no ticket required",
    eligibilityDetails: "This event is free and open to all with no ticket required. Entry is on a first come, first served basis.",
    description: "A public talk at LSE where economist Isabella Weber (University of Massachusetts Amherst), known for her work on inflation and price stabilisation policy, discusses her new book on affordability, democracy and economic systems, in conversation with LSE's Lea Ypi.",
    whyRelevant: "If you're interested in economics, this is a chance to hear a research economist talk about real-world policy issues like inflation and price controls, and how economic ideas connect to broader questions about society and democracy — a good way to see economics applied beyond the textbook.",
    officialUrl: "https://www.lse.ac.uk/events/ralph-miliband-programme/anti-fascist-economics-in-defense-of-affordability-dignity-and-democracy",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-department-of-geography-and-environment-global-school-of", {
    addedOn: "2026-11-03",
    timeNeeded: "1–2 hours",
    name: "Can global value chains go green? Trade, investment and the net-zero development challenge",
    provider: "LSE (Department of Geography and Environment, Global School of Sustainability, International Growth Centre)",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "International Economics",
      "Development Economics",
      "Public Policy",
      "Economics"
    ],
    yearGroups: [
      "Year 12"
    ],
    minAge: null,
    maxAge: null,
    location: "LSE campus, London (venue tbc to ticketholders) and online via LSE Live",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "free",
    eventStart: "2026-11-18",
    eventEnd: "2026-11-18",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public, no specific eligibility restrictions stated",
    eligibilityDetails: "Open to the public, no specific eligibility restrictions stated",
    description: "This is a free public talk at LSE bringing together leading economists from the World Bank, European Bank for Reconstruction and Development, Asian Infrastructure Investment Bank and LSE to discuss whether global trade and investment can support both economic development and environmental sustainability. You can attend in person at LSE's campus or watch online via LSE Live.",
    whyRelevant: "If you're interested in how economics connects to real-world issues like international trade, development and climate policy, this talk offers a chance to hear directly from economists working at major international institutions like the World Bank and OECD, and to see how academic research on global value chains feeds into policy debates.",
    officialUrl: "https://www.lse.ac.uk/events/global-value-chains",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-health-london-school-of-economics-the-economics-of-chanc", {
    addedOn: "2026-11-03",
    timeNeeded: "1–2 hours",
    name: "The economics of chance: what random events reveal about forces shaping health",
    provider: "LSE Health, London School of Economics",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Public Policy"
    ],
    yearGroups: [
      "Year 12"
    ],
    location: "London / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    eventStart: "2026-11-26",
    eventEnd: "2026-11-26",
    status: "open",
    recurring: false,
    eligibilitySummary: "Check the official page for exact eligibility.",
    eligibilityDetails: "Check the official page for exact eligibility.",
    description: "A public lecture by Harvard physician-economist Anupam B Jena, exploring how economists use \"natural experiments\" — real-world events that mimic controlled experiments — to understand what drives healthcare spending, quality, and patient outcomes. Jena will discuss findings from his research and his book Random Acts of Medicine, showing how economic thinking can uncover patterns in medical and policy behaviour.",
    whyRelevant: "This talk shows how economic reasoning and data analysis are applied beyond traditional finance or markets — to healthcare policy — using a method (natural experiments) that's a great introduction to applied economic research. It's a chance to see how a top health economist thinks through real-world problems, whether you attend in person or watch online.",
    officialUrl: "https://www.lse.ac.uk/events/economics-chance-health",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-hayek-programme-in-economics-and-liberal-political-econo", {
    addedOn: "2026-11-03",
    timeNeeded: "1–2 hours",
    name: "British progress and the centre-right",
    provider: "LSE (Hayek Programme in Economics and Liberal Political Economy)",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Public Policy",
      "Markets"
    ],
    yearGroups: [
      "Year 12"
    ],
    location: "London / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    eventStart: "2026-12-01",
    eventEnd: "2026-12-01",
    status: "open",
    recurring: false,
    eligibilitySummary: "Check the official page for exact eligibility.",
    eligibilityDetails: "Check the official page for exact eligibility.",
    description: "This LSE public event brings together an entrepreneur, a former MP, a policy expert and an LSE economics professor to debate whether a market-liberal agenda — covering productivity, planning reform, energy costs and competition — can tackle the UK's regional inequality and stagnant growth. You can attend in person at LSE's campus or watch online via LSE Live.",
    whyRelevant: "If you're interested in economics and public policy, this is a chance to hear live debate among practitioners and an LSE economics professor on real UK growth and productivity issues, and to see how economic theory gets applied to live policy arguments.",
    officialUrl: "https://www.lse.ac.uk/events/british-progress",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),

  // Added by hand on 3 Nov 2026 after a London-focus search; each checked on its official page.
  entry("kcl-k-plus", {
    addedOn: "2026-11-03",
    timeNeeded: "2 years, alongside school",
    name: "K+ (Social Science & Public Policy pathway)",
    provider: "King's College London",
    type: "University programme",
    subjects: ["Economics"],
    topics: ["Economics", "Public Policy"],
    yearGroups: ["Year 12"],
    location: "London",
    deliveryMode: "in-person",
    ukWide: false,
    costType: "free",
    applicationsOpen: "2026-11-09",
    applicationDeadline: "2026-11-30",
    status: "coming-soon",
    recurring: true,
    eligibilitySummary:
      "Year 12 at a non-selective state school in Greater London (or a target region), usually with no parent who went to university.",
    eligibilityDetails:
      "Applicants must be in Year 12, live or go to school in Greater London or a listed target region, attend a non-selective state school, have 8 GCSEs at 4–9 including English and Maths with at least five at 6–9, and usually have no parent or carer who completed university. Grade requirements can be waived for care-experienced, estranged, forced-migrant, Gypsy, Roma or Traveller, and homeless students. One application only.",
    description:
      "A two-year King's College London programme running through Year 12 and 13. Economics sits in the Social Science & Public Policy pathway, which runs a non-residential summer school on the Strand campus plus events through the year. Applications for the 2026–28 cohort are open 9–30 November 2026.",
    whyRelevant:
      "Finishing K+ can get you up to a two-grade reduced offer for most King's courses and a £1,000 bursary if you enrol, and the pathway covers economics, politics and social policy.",
    officialUrl: "https://www.kcl.ac.uk/study/social-mobility/projects/prospective-students/k-plus",
    sourceLastChecked: "2026-11-17",
    wideningParticipation: true,
    dateConfidence: "confirmed",
    featured: true,
  }),

  entry("smf-aspiring-professionals-programme", {
    addedOn: "2026-11-03",
    name: "Aspiring Professionals Programme",
    provider: "Social Mobility Foundation",
    type: "Mentoring / development",
    subjects: ["Economics"],
    topics: ["Economics", "Finance", "Banking", "Professional Services"],
    yearGroups: ["Year 12"],
    location: "London or UK-wide (mostly online)",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "free",
    applicationsOpen: "2026-09-01",
    applicationDeadline: "2026-12-11",
    status: "open",
    recurring: true,
    eligibilitySummary:
      "Year 12 at a state school, eligible for free school meals or care-experienced, or meeting two other low-income or first-generation criteria.",
    eligibilityDetails:
      "You must be in Year 12, never have attended a fee-paying school, and either be eligible for free school meals or care-experienced, or meet two of: first in your family to go to university, household income under £45,000, or your highest-paid parent works in a target occupation group or is unemployed. Grade requirements apply (four GCSEs at 7–9 in England), with exemptions for care-experienced applicants. Applications close at 12pm on Friday 11 December.",
    description:
      "A free programme that supports students from Year 12 to their first graduate job: a mentor from your chosen sector, work experience with partner employers, skills sessions and help with university applications. Sectors include Banking & Finance and a J.P. Morgan Finance Programme that covers economics. APP City runs in London; most of it is remote.",
    whyRelevant:
      "A mentor and real work experience in banking, finance or economics, plus university application support, from Year 12 onwards and completely free.",
    officialUrl: "https://socialmobility.org.uk/apply",
    sourceLastChecked: "2026-11-17",
    wideningParticipation: true,
    dateConfidence: "confirmed",
    featured: true,
  }),

  entry("fitzwilliam-economics-essay-competition", {
    addedOn: "2026-11-03",
    timeNeeded: "a few weeks of writing",
    name: "Gerald O'Connell Essay Competition in Economics",
    provider: "Fitzwilliam College, Cambridge",
    type: "Essay competition",
    subjects: ["Economics"],
    topics: ["Economics"],
    yearGroups: ["Year 12"],
    location: "UK-wide (entered online)",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    status: "open",
    applicationDeadline: "2027-02-26",
    recurring: true,
    previousCycle: {
      label: "2026 competition",
      applicationDeadline: "2026-02-27",
      notes: "A 1,500-word essay answering one of the college's economics questions, submitted online as a PDF. Past deadlines: 28 Feb 2025, 1 Mar 2024.",
    },
    eligibilitySummary:
      "Year 12 (or equivalent) home students at UK state schools.",
    eligibilityDetails:
      "The 2027 Gerald O'Connell Competition in Economics is open to all home students in Year 12 (or equivalent) attending a state school in the UK. Read the rules in the economics questions PDF on the official page before you start.",
    description:
      "Fitzwilliam College's annual economics essay prize. For 2027 you answer the economics questions in no more than 1,200 words in total, using the college's submission template and research log, by 6pm on Friday 26 February. Two optional support webinars run on 13 January and 10 February.",
    whyRelevant:
      "A Cambridge college essay prize judged by economists. It's a strong thing to write about in a personal statement, and the questions are a good way to read beyond the A-level syllabus.",
    officialUrl: "https://www.fitz.cam.ac.uk/fitzwilliam-college-essay-competitions-2027",
    sourceLastChecked: "2026-11-17",
    dateConfidence: "confirmed",
  }),

  entry("john-locke-essay-competition", {
    addedOn: "2026-11-03",
    timeNeeded: "a few weeks of writing",
    name: "John Locke Institute Essay Competition (Economics)",
    provider: "John Locke Institute",
    type: "Essay competition",
    subjects: ["Economics"],
    topics: ["Economics", "Markets"],
    yearGroups: ["Year 12", "Year 13"],
    maxAge: 18,
    location: "Online (awards in London)",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    status: "watchlist",
    recurring: true,
    expectedWindow: "2027 dates not announced yet",
    previousCycle: {
      label: "2026 competition",
      applicationDeadline: "2026-05-31",
      eventStart: "2026-10-03",
      notes: "Registration closed 31 March 2026 (late registration to 30 April); essays were due 31 May 2026; the awards dinner was in London on 3 October 2026. 2026 economics questions included a cashless society and personalised pricing.",
    },
    eligibilitySummary: "Students anywhere, under 19 on the submission deadline.",
    eligibilityDetails:
      "Open to students of any age under 19 on the submission deadline, in any country. You must register before you submit. Entry is free; late submission costs a fee.",
    description:
      "An international essay competition with an economics category: pick one of three questions and write an essay arguing your answer. Shortlisted students are invited to an academic conference and awards dinner in London.",
    whyRelevant:
      "One of the best-known essay prizes for sixth-formers. Economics admissions tutors recognise it, and the questions push you to argue rather than describe.",
    officialUrl: "https://www.johnlockeinstitute.com/essay-competition",
    sourceLastChecked: "2026-11-17",
    dateConfidence: "previous-cycle",
  }),

  entry("sutton-trust-summer-schools", {
    addedOn: "2026-11-03",
    timeNeeded: "a week",
    eventEnd: "2027-08",
    eventStart: "2027-06",
    applicationDeadline: "2027-03-04",
    applicationsOpen: "2027-01-11",
    name: "Sutton Trust Summer Schools",
    provider: "Sutton Trust",
    type: "Summer school",
    subjects: ["Economics"],
    topics: ["Economics", "Finance", "Data"],
    yearGroups: ["Year 12"],
    location: "UK-wide (London partners include Imperial and UCL)",
    deliveryMode: "in-person",
    ukWide: true,
    costType: "free",
    status: "coming-soon",
    recurring: true,
    previousCycle: {
      label: "2026 summer schools",
      applicationsOpen: "2026-01-12",
      applicationDeadline: "2026-03-05",
      notes: "Free residential and non-residential summer schools at leading universities in over 40 subjects, including economics courses (for example Imperial's Economics, Finance and Data Science).",
    },
    eligibilitySummary: "Year 12 students who have always attended state schools, with priority for less advantaged backgrounds.",
    eligibilityDetails:
      "For Year 12 students at UK state schools. Priority criteria include free school meals, being first in your family to go to university, and living in an area with low progression to higher education. Check the Sutton Trust eligibility page for the 2027 criteria.",
    description:
      "Free university summer schools for state-school Year 12 students: a week of lectures, seminars and student life in the subject you choose, completely free.",
    whyRelevant:
      "A free week studying economics at a top university, which some partner universities recognise with contextual or guaranteed alternative offers.",
    officialUrl: "https://summerschools.suttontrust.com/",
    sourceLastChecked: "2026-11-22",
    wideningParticipation: true,
    dateConfidence: "confirmed",
  }),
  entry("lse-international-inequalities-institute-addressing-the-adve", {
    addedOn: "2026-11-08",
    timeNeeded: "1–2 hours",
    name: "Addressing the adverse consequences of inequality (John Hills Memorial Lecture)",
    provider: "LSE International Inequalities Institute",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Public Policy",
      "Fiscal Policy"
    ],
    yearGroups: [
      "Year 12"
    ],
    location: "London (LSE campus) / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    eventStart: "2026-11-25",
    eventEnd: "2026-11-25",
    status: "open",
    recurring: true,
    eligibilitySummary: "Open to the public, both in-person and online",
    eligibilityDetails: "Open to the public, both in-person and online",
    description: "This inaugural John Hills Memorial Lecture, hosted by LSE's International Inequalities Institute, brings together leading economists Richard Blundell (UCL) and Francisco Ferreira (LSE) to discuss inequalities in income, work, wealth, place and health in advanced economies like the UK, drawing on the IFS Deaton Review. It explores why economic policies need to go beyond redistribution to address the root causes of inequality.",
    whyRelevant: "If you're interested in economics and public policy, this lecture offers a chance to hear from two highly distinguished economists discussing real-world issues like wealth inequality, regional disparities, and social mobility - directly connecting academic economic theory to pressing policy debates in the UK.",
    officialUrl: "https://www.lse.ac.uk/events/consequences-inequality",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-hayek-programme-in-economics-and-liberal-political-econo-2", {
    addedOn: "2026-11-08",
    timeNeeded: "1–2 hours",
    name: "Is Bitcoin the way to a better money? Is gold?",
    provider: "LSE Hayek Programme in Economics and Liberal Political Economy",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Monetary Policy",
      "Finance"
    ],
    yearGroups: [
      "Year 12"
    ],
    location: "London",
    deliveryMode: "in-person",
    ukWide: false,
    minAge: null,
    maxAge: null,
    costType: "free",
    eventStart: "2026-12-09",
    eventEnd: "2026-12-09",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to all, no registration required",
    eligibilityDetails: "Free and open to all; seats are first-come-first-served on the day with no pre-registration.",
    description: "A free public lecture at LSE where Professor Lawrence H. White (George Mason University), author of Better Money: Gold, Fiat, or Bitcoin?, compares gold, fiat currency and Bitcoin as monetary standards, examining how each performs under economic shocks and what might make the soundest money in a digital age. An economic journalist will join as a discussant.",
    whyRelevant: "If you're curious about how money actually works and whether alternatives like Bitcoin or gold could do a better job than central bank currencies, this talk offers a rigorous but accessible comparison from a leading monetary economist, plus a live discussion with a journalist — a great way to see university-level economic debate in action.",
    officialUrl: "https://www.lse.ac.uk/hayek/events/future-of-money-bitcoin-gold",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-centre-for-macroeconomics-money-the-inside-story", {
    addedOn: "2026-11-15",
    timeNeeded: "1–2 hours",
    name: "Money: the inside story",
    provider: "LSE Centre For Macroeconomics",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Monetary Policy",
      "Banking"
    ],
    yearGroups: [
      "Year 12"
    ],
    location: "London",
    deliveryMode: "in-person",
    ukWide: false,
    minAge: null,
    maxAge: null,
    costType: "free",
    applicationsOpen: "2026-12-14",
    eventStart: "2027-01-21",
    eventEnd: "2027-01-21",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public; tickets requested online",
    eligibilityDetails: "Open to the public; tickets requested online",
    description: "A public talk at LSE where Rupal Patel and Jack Leslie, both economic advisers at the Bank of England, discuss their book 'Money: The Inside Story'. They'll cover how money works, what causes inflation, and what happens inside the Bank of England during a banking crisis, chaired by LSE Professor Ricardo Reis.",
    whyRelevant: "This talk offers a chance to hear directly from Bank of England economists about how inflation and monetary policy work in practice, giving real-world insight into topics you'll encounter in A-level Economics, delivered by practitioners rather than just textbooks.",
    officialUrl: "https://www.lse.ac.uk/events/money-1",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),
  entry("lse-department-of-international-development-coming-full-circ", {
    addedOn: "2026-11-15",
    timeNeeded: "1–2 hours",
    name: "Coming full circle? Sir Arthur Lewis and the future of development theory",
    provider: "LSE Department of International Development",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Development Economics",
      "Public Policy"
    ],
    yearGroups: [
      "Year 12"
    ],
    location: "London (in-person) / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    eventStart: "2027-01-26",
    eventEnd: "2027-01-26",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public; no age or academic restrictions stated.",
    eligibilityDetails: "Open to the public; no age or academic restrictions stated.",
    description: "A free public lecture and panel discussion at LSE marking the legacy of Nobel Laureate economist Sir Arthur Lewis. The evening opens with a short lecture from St Lucia's Foreign Minister, followed by a panel of LSE economists and development academics discussing Lewis's contributions and their relevance to development economics today.",
    whyRelevant: "This is a chance to hear leading academics discuss development economics — a key area of the subject — and see how historical economic theory connects to today's policy debates, whether you attend in person or watch online.",
    officialUrl: "https://www.lse.ac.uk/events/development-theory",
    sourceLastChecked: "2026-11-17",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: false,
    dateConfidence: "confirmed"
  }),

  // ---- Added 15 Nov 2026 from a source search; every fact checked on the official page that day. ----

  entry("harvard-international-economics-essay-contest", {
    addedOn: "2026-11-15",
    timeNeeded: "a few weeks of writing",
    name: "Harvard International Economics Essay Contest",
    provider: "Harvard Undergraduate Economics Association",
    type: "Essay competition",
    topics: ["Economics", "International Economics"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: null,
    maxAge: null,
    location: "Online (open worldwide)",
    deliveryMode: "online",
    ukWide: true,
    costType: "paid",
    costAmount: 35,
    costCurrency: "USD",
    financialSupport:
      "US$35 entry fee for schools outside the US, paid by card when you submit. If you can't pay by card or need a fee waiver, email competitions@thehuea.org instead of submitting the form.",
    applicationsOpen: "2026-10-26",
    applicationDeadline: "2027-01-05",
    status: "open",
    recurring: true,
    eligibilitySummary: "High school students anywhere in the world. Year 12 and 13 enter the Grades 11–12 division.",
    eligibilityDetails:
      "Open to high school students anywhere in the world, in two divisions set by your grade on the deadline. Students in their final or second-to-last year of secondary school (Year 12 or 13 in the UK) enter the Grades 11–12 division. Individual entries only, one per student. The deadline is 11:59pm Eastern Time on 5 January 2027 (4:59am UK time on 6 January), and late entries aren't accepted.",
    description:
      "Take a position on a current economic question and defend it in up to 1,500 words. This year's prompts cover AI and young people's first jobs, caps on international students, free instant-payment systems like India's UPI, who should pay for climate damage to homes, and minimum wages where many people work informally. You can also pose your own question. Essays are judged anonymously, and winners are announced in March 2027.",
    whyRelevant:
      "A tightly argued 1,500-word essay on a live economic question is exactly the kind of independent thinking you'll do at university, and the prompts are global, so you can use evidence from the UK or anywhere else.",
    officialUrl: "https://www.thehuea.org/competitions/hieec",
    sourceLastChecked: "2026-11-17",
    dateConfidence: "confirmed",
  }),

  entry("erc-econ-club", {
    addedOn: "2026-11-15",
    timeNeeded: "an hour here and there",
    name: "Econ Club",
    provider: "Economic Research Council",
    type: "Mentoring / development",
    topics: ["Economics", "Public Policy"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: null,
    maxAge: null,
    location: "Online",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    status: "open",
    recurring: true,
    expectedWindow: "Your teacher can register the school any time through the Economic Research Council's sign-up form.",
    eligibilitySummary: "Sixth form students at any UK school. Your teacher signs the school up.",
    eligibilityDetails:
      "A teacher registers the school and its students through the Economic Research Council's sign-up form. The ERC says it offers the programme free to every school in the UK.",
    description:
      "A sixth-form programme from Britain's oldest economics think tank: webinars with economists and policymakers, a research component, mentoring and an ambassadors scheme. All the webinars are available on demand, so you can watch them whenever suits you.",
    whyRelevant:
      "Talks that go beyond the A-level syllabus and challenge its assumptions, with a research project if you want to go further.",
    teacherPitch:
      "Free for every UK school and almost no admin: register once and your students get on-demand webinars that build on A-level content, plus an optional research component and mentoring for keen students.",
    officialUrl: "https://ercouncil.org/the-ercs-econ-club/",
    sourceLastChecked: "2026-11-22",
    requiresTeacher: true,
    dateConfidence: "confirmed",
  }),

  entry("gresham-romantic-history-of-copyright", {
    addedOn: "2026-11-15",
    timeNeeded: "about an hour",
    name: "The Romantic History of Copyright",
    provider: "Gresham College",
    type: "Taster / event",
    topics: ["Economics", "Economic History", "AI"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: null,
    maxAge: null,
    location: "London (Barnard's Inn Hall, Holborn) or online",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "free",
    eventStart: "2027-01-12",
    eventEnd: "2027-01-12",
    status: "open",
    recurring: false,
    eligibilitySummary: "Free public lecture, open to anyone. Register to attend in person or watch online.",
    eligibilityDetails:
      "Gresham College lectures are free and open to the public. Register on the official page to attend at Barnard's Inn Hall, Holborn, or to watch online. Tuesday 12 January 2027, 6pm.",
    description:
      "Economist Professor Daniel Susskind on the long history of copyright, now at the centre of a fight between AI companies that need data and creators who don't want to give it away. He covers the competing justifications for copyright and the strange economic properties of ideas that complicate them. Part of his series AI, Copyright and the Fight for Free Culture.",
    whyRelevant:
      "Ideas behave very differently from ordinary goods: anyone can use one without using it up. This lecture shows what that means for markets, using one of the biggest economic arguments around AI right now.",
    officialUrl: "https://www.gresham.ac.uk/whats-on/romantic-copyright",
    sourceLastChecked: "2026-11-17",
    dateConfidence: "confirmed",
  }),

  entry("imperial-sutton-trust-economics-finance-data-science", {
    addedOn: "2026-11-15",
    name: "Economics, Finance and Data Science Summer School",
    provider: "Imperial College London / Sutton Trust",
    type: "Summer school",
    topics: ["Economics", "Finance", "Data"],
    yearGroups: ["Year 12"],
    location: "London (Imperial College London)",
    deliveryMode: "in-person",
    ukWide: false,
    costType: "free",
    applicationsOpen: "2027-01-11",
    applicationDeadline: "2027-03-04",
    status: "coming-soon",
    recurring: true,
    previousCycle: {
      label: "2026 summer school",
      eventStart: "2026-07-14",
      eventEnd: "2026-07-17",
      notes:
        "Ran 14–17 July 2026 at Imperial, with two online events beforehand. 2027 dates for this course aren't published yet.",
    },
    eligibilitySummary:
      "Year 12 at a UK state school. You need eight GCSEs with at least five at 7–9 (including 7–9 in maths and sciences) and at least a 5 in English Language.",
    eligibilityDetails:
      "Applications go through the Sutton Trust's UK Summer Schools, which open on 11 January 2027 and close on 4 March 2027. This course asks for a minimum of eight GCSEs with at least five at grades 7–9, including 7–9 in maths and sciences, and at least grade 5 in English Language. The Sutton Trust's general criteria (state school, with priority for less advantaged backgrounds) also apply. Check them on the official page.",
    description:
      "A free summer school at Imperial College Business School combining economics, finance and data science, with lectures, workshops and real-world case studies, plus two online events beforehand to get you ready. It's one of the Sutton Trust's UK Summer Schools, so you apply through the Sutton Trust.",
    whyRelevant:
      "A taste of how economics is studied with data at one of London's top universities, at no cost to you.",
    officialUrl: "https://summerschools.suttontrust.com/course/imperial-college-london/economics-finance-and-data-science/",
    sourceLastChecked: "2026-11-22",
    wideningParticipation: true,
    dateConfidence: "confirmed",
  }),

  entry("marshall-society-essay-competition", {
    addedOn: "2026-11-15",
    timeNeeded: "a few weeks of writing",
    name: "Marshall Society Essay Competition",
    provider: "Marshall Society (University of Cambridge)",
    type: "Essay competition",
    topics: ["Economics", "Economic History", "Monetary Policy"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: null,
    maxAge: null,
    location: "Online (open worldwide)",
    deliveryMode: "online",
    ukWide: true,
    costType: "unknown",
    status: "watchlist",
    recurring: true,
    expectedWindow: "2027 titles not announced yet",
    previousCycle: {
      label: "2026 competition",
      applicationDeadline: "2026-08",
      notes:
        "Six essay titles, including whether tariffs are always 'bad', central banks and energy shocks, Britain leaving the gold standard in 1931, and whether the stock market is the economy. Almost 1,500 essays from around the world. The official page doesn't state the 2026 deadline; third-party listings give 30 August 2026.",
    },
    eligibilitySummary: "Pre-university students; the 2026 competition took entries from all around the world.",
    description:
      "The essay competition of Cambridge University's official economics society, with a choice of titles mixing current policy, theory and economic history. Winners and highly commended entries are named on the society's website.",
    whyRelevant:
      "The titles read like Cambridge supervision questions, so it's good practice at arguing both sides with theory and evidence, even if you don't place.",
    officialUrl: "https://marshallsoc.org/marshall-society-essay-competition-2026/",
    sourceLastChecked: "2026-11-22",
    dateConfidence: "previous-cycle",
  }),
  // ---- Added 17 Nov 2026 from a manual source search; every fact checked on the official page that day. ----

  entry("ucl-masterclass-history-politics-economics", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "an hour",
    name: "UCL Masterclass: History, Politics and Economics",
    provider: "UCL",
    type: "Taster / event",
    subjects: ["Economics", "History", "Politics"],
    topics: ["Economics", "Public Policy", "Economic History"],
    yearGroups: ["Year 12"],
    location: "Online",
    deliveryMode: "online",
    ukWide: true,
    costType: "free",
    applicationDeadline: "2027-01-18",
    eventStart: "2027-02-02",
    eventEnd: "2027-02-02",
    status: "open",
    recurring: true,
    eligibilitySummary: "Year 12 students who meet at least one of UCL's widening-participation shortlisting criteria.",
    eligibilityDetails:
      "UCL offers a place to every eligible applicant who meets at least one of the shortlisting criteria (points 2 to 6) on its 'Who we work with' page. Applications for the February sessions close at 9am on Monday 18 January 2027.",
    description:
      "A free, hour-long online lecture from UCL academics and PhD students, part of UCL's 2027 Masterclasses for Year 12. The History, Politics and Economics session runs on Tuesday 2 February, 4pm to 5pm. The same series has an International Management session on 23 February.",
    whyRelevant:
      "A short, low-commitment taste of how economics is taught at UCL, alongside the history and politics it connects to.",
    officialUrl: "https://www.ucl.ac.uk/engage/events/2027/feb/ucl-masterclasses-2027",
    wideningParticipation: true,
    dateConfidence: "confirmed",
  }),

  entry("seo-london-empower", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "18 months, alongside school",
    name: "SEO Empower",
    provider: "SEO London",
    type: "Finance insight",
    subjects: ["Economics", "Finance", "Business"],
    topics: ["Finance", "Banking", "Business", "Professional Services"],
    yearGroups: ["Year 12", "Year 13"],
    location: "London (in person in school holidays and on some Saturdays) / Online",
    deliveryMode: "hybrid",
    ukWide: false,
    costType: "unknown",
    applicationDeadline: "2027-01",
    status: "open",
    recurring: true,
    eligibilitySummary:
      "Year 12 students from low socioeconomic backgrounds, predicted or achieving grade 6 or above in GCSE Maths and English Language.",
    eligibilityDetails:
      "For students from low socioeconomic backgrounds who want a corporate career after 18. SEO London asks about predicted or achieved grade 6 or above in GCSE Maths and English Language, and about circumstances such as free school meals in the past six years, being a refugee or asylum seeker, care experience, or living in social housing with parents who didn't go to university. Applications are reviewed case by case: you register an account with SEO Schools first, and eligible students are then given access to apply.",
    description:
      "An 18-month work-readiness programme that starts in January of Year 12 and finishes in the summer of Year 13: insights into corporate industries (investment banking, asset management, alternative investments, consulting, insurance, real estate and more), work experience, skills training, mentoring, networking and university advice. It runs in person in the school holidays and on some Saturdays, and online during term. Applications open in the autumn term and offers are made on a rolling basis until the spring term starts in January, so apply early.",
    whyRelevant:
      "Sustained, practical exposure to the finance and business world that economics feeds into, with mentoring and university support along the way.",
    officialUrl: "https://www.seo-london.org/seo-empower",
    wideningParticipation: true,
    dateConfidence: "confirmed",
  }),

  entry("british-economics-olympiad", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "two online tests, maybe a final",
    name: "British Economics Olympiad",
    provider: "Rochester Independent College",
    type: "Competition",
    subjects: ["Economics", "Finance", "Business"],
    topics: ["Economics", "Finance", "Business"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: null,
    maxAge: 19,
    location: "UK-wide (online rounds; final at Rochester Independent College, Kent)",
    deliveryMode: "hybrid",
    ukWide: true,
    costType: "unknown",
    status: "open",
    recurring: true,
    expectedWindow: "Registration for 2027 is open now. The 2027 round dates aren't published yet (last year's UK final was on 26 March).",
    eligibilitySummary: "Students at any UK secondary school or college, aged 19 or under.",
    eligibilityDetails:
      "Open to all secondary schools and colleges across the UK. The questions are aimed at GCSE and A-level students, the organisers recommend entrants are at least 14, and you must be 19 or younger. Register through the form on the official page.",
    description:
      "The UK's national economics olympiad, run by Rochester Independent College for the International Economics Olympiad Committee. Stage 1 is 50 economics questions online, stage 2 is a financial literacy multiple-choice test, and the top scorers are invited to a final where teams present solutions to a business case to a panel of judges. The winning team represents the UK at the International Economics Olympiad. Last year the UK final was on 26 March, and the top 25 of over 1,700 entrants took part.",
    whyRelevant:
      "Tests economic reasoning beyond the A-level syllabus against the clock, and the business-case final is close to how economics is used in practice.",
    officialUrl: "https://rochester-college.org.uk/life-at-ric/british-economics-olympiad",
    dateConfidence: "confirmed",
  }),

  entry("warwick-future-economist-essay", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "a few weeks of writing",
    name: "Warwick Future Economist Essay Competition",
    provider: "University of Warwick",
    type: "Essay competition",
    subjects: ["Economics"],
    topics: ["Economics", "International Economics", "AI"],
    yearGroups: ["Year 12", "Year 13"],
    minAge: 16,
    maxAge: 18,
    location: "Online (UK schools)",
    deliveryMode: "online",
    ukWide: true,
    costType: "unknown",
    status: "watchlist",
    recurring: true,
    expectedWindow: "The 2026–27 round hasn't been announced yet.",
    eligibilitySummary: "16–18-year-olds at schools in the UK.",
    eligibilityDetails:
      "The Warwick Economics Society and Warwick's Department of Economics invite 16–18-year-olds from UK schools to enter. Check the official page for the rules once the next round is announced.",
    description:
      "An essay competition run by the Warwick Economics Society with Warwick's Department of Economics. In the last round, students wrote up to 1,000 words on one of three questions: whether globalisation is coming to an end, whether AI-driven automation can solve the productivity puzzle in advanced economies, and how government should balance reducing inequality with promoting growth. The society shortlists the best essays for economics faculty to read, with a £100 first prize and £50 prizes for finalists.",
    whyRelevant:
      "A short essay read by Warwick economists, on questions that link straight to A-level macroeconomics.",
    officialUrl: "https://warwick.ac.uk/fac/soc/economics/about/outreach/warwick-future-economists/",
    dateConfidence: "expected",
  }),

  entry("lse-climate-nature-prosperity", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "1–2 hours",
    name: "Climate, nature and prosperity",
    provider: "LSE Department of Geography and Environment",
    type: "Taster / event",
    subjects: ["Economics"],
    topics: ["Economics", "Public Policy", "Markets"],
    yearGroups: ["Year 12"],
    location: "London (LSE campus) / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    eventStart: "2026-12-10",
    eventEnd: "2026-12-10",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public, in person or online.",
    eligibilityDetails:
      "A public LSE event on Thursday 10 December 2026, 6.30pm to 8pm, in person on the LSE campus (venue confirmed to ticket holders) or online. Check the official page for how to attend.",
    description:
      "Geoffrey Heal, an environmental and resource economist, asks how societies should value the natural systems prosperity depends on: how to manage natural capital, how to design markets and policies that reflect environmental limits, and how to reconcile growth with protecting the natural world. With LSE's Eugenie Dugoua.",
    whyRelevant:
      "Externalities, natural capital and market design from a leading environmental economist: a strong match for the environmental side of A-level economics.",
    officialUrl: "https://www.lse.ac.uk/events/climate-nature-prosperity",
    dateConfidence: "confirmed",
  }),

  entry("lse-martin-lewis-understand-causes", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "1–2 hours",
    name: "Martin Lewis in conversation: to understand the causes of things, and then do something about them",
    provider: "LSE Department of Government",
    type: "Taster / event",
    subjects: ["Economics"],
    topics: ["Economics", "Finance", "Public Policy"],
    yearGroups: ["Year 12"],
    location: "London (LSE campus) / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    applicationsOpen: "2027-01-05",
    eventStart: "2027-01-14",
    eventEnd: "2027-01-14",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public: in-person tickets by ballot, or watch online.",
    eligibilityDetails:
      "To attend in person, request one ticket through the online ballot, which opens at 10am on Tuesday 5 January 2027 and stays open until at least 10am on Wednesday 6 January. The event is also streamed online.",
    description:
      "LSE alumnus Martin Lewis, the consumer champion and financial-education campaigner, talks with LSE President Larry Kramer about turning understanding into action: making complex financial advice accessible, campaigning for change, and the role of the social sciences in tackling the problems society faces.",
    whyRelevant:
      "Personal finance, consumer markets and how economic understanding becomes real-world change, from one of LSE's best-known graduates.",
    officialUrl: "https://www.lse.ac.uk/events/understand-causes",
    dateConfidence: "confirmed",
  }),

  entry("lse-economics-of-desire-scarcity", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "1–2 hours",
    name: "On the politics of desire and the economics of the other",
    provider: "LSE Department of Management",
    type: "Taster / event",
    subjects: ["Economics"],
    topics: ["Economics", "Markets", "Business"],
    yearGroups: ["Year 12"],
    location: "London (LSE campus) / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    applicationsOpen: "2027-01-13",
    eventStart: "2027-02-03",
    eventEnd: "2027-02-03",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public: in-person tickets requested online, or watch online.",
    eligibilityDetails:
      "To attend in person, request one ticket through the online form, which opens at 12 noon on Wednesday 13 January 2027. The event is also streamed online.",
    description:
      "In his inaugural lecture, behavioural economist Kristóf Madarász looks at why people often value luxury goods, concerts and sporting events more when access is limited by queues or ballots rather than by higher prices or more capacity, and how scarcity and exclusivity shape consumer demand, business strategy and public policy.",
    whyRelevant:
      "A behavioural twist on rationing and the price mechanism: why sellers don't always do the textbook thing and raise the price.",
    officialUrl: "https://www.lse.ac.uk/events/desire-choice-markets",
    dateConfidence: "confirmed",
  }),

  entry("lse-cooperatives-twenty-first-century", {
    addedOn: "2026-11-17",
    sourceLastChecked: "2026-11-17",
    timeNeeded: "1–2 hours",
    name: "Cooperatives in the twenty-first century",
    provider: "LSE Department of Economics",
    type: "Taster / event",
    subjects: ["Economics"],
    topics: ["Economics", "Labour Economics", "Business"],
    yearGroups: ["Year 12"],
    location: "London (LSE campus) / Online",
    deliveryMode: "hybrid",
    ukWide: true,
    minAge: null,
    maxAge: null,
    costType: "free",
    applicationsOpen: "2027-01-13",
    eventStart: "2027-02-11",
    eventEnd: "2027-02-11",
    status: "open",
    recurring: false,
    eligibilitySummary: "Open to the public: in-person tickets requested online, or watch online.",
    eligibilityDetails:
      "To attend in person, request one ticket through the online form, which opens at 12 noon on Wednesday 13 January 2027. The event is also streamed online.",
    description:
      "Francesco Caselli talks about his new book, which proposes tackling inequality at its source: keeping free markets but replacing traditional corporations with worker-managed cooperatives. Drawing on mainstream economics, he explains how cooperatives can be designed so members have the incentive to work hard, matching conventional firms' productivity while sharing prosperity more fairly.",
    whyRelevant:
      "Incentives, the theory of the firm and the distribution of income, argued with standard economic tools.",
    officialUrl: "https://www.lse.ac.uk/events/cooperatives",
    dateConfidence: "confirmed",
  }),
  entry("queen-mary-university-of-london-queen-mary-futures-economics", {
    name: "Queen Mary Futures - Economics and Finance strand",
    provider: "Queen Mary University of London",
    type: "Taster / event",
    subjects: [
      "Economics"
    ],
    topics: [
      "Economics",
      "Finance"
    ],
    yearGroups: [
      "Year 12"
    ],
    location: "London",
    deliveryMode: "in-person",
    ukWide: false,
    minAge: null,
    maxAge: null,
    costType: "free",
    applicationsOpen: "2027-02",
    status: "open",
    recurring: true,
    eligibilitySummary: "Year 12 students meeting at least one Widening Participation criterion and studying subjects relevant to Economics and Finance entry requirements.",
    eligibilityDetails: "Students must meet the programme's core requirements as well as at least one Widening Participation criterion, and should be studying subjects/qualifications that would make them eligible for the Economics and Finance course entry requirements at Queen Mary.",
    description: "Queen Mary Futures is a widening participation programme for Year 12 students offering a subject taster in Economics and Finance, run as a series of after-school sessions on the Mile End campus, designed to give insight into university-level study of the subject.",
    whyRelevant: "If you're interested in studying Economics or Finance at university, this programme gives you a taste of what university-level study in the subject involves, run directly by a London university's Economics and Finance department.",
    officialUrl: "https://www.qmul.ac.uk/outreach/access-programmes/queen-mary-futures/",
    sourceLastChecked: "2026-11-29",
    addedOn: "2026-11-29",
    requiresTeacher: false,
    requiresSchoolNomination: false,
    wideningParticipation: true,
    dateConfidence: "confirmed"
  }),
];
