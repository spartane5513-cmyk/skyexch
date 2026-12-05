export type SportType = "cricket" | "soccer" | "tennis";

export interface OddsPair {
  back?: string;
  backSize?: string;
  lay?: string;
  laySize?: string;
}

export interface MatchEvent {
  id: string;
  sport: SportType;
  name: string;
  timeText: string;
  isInPlay: boolean;
  dayGroup: "inplay" | "today" | "tomorrow";
  matched: string;
  league: string;
  hasFancy?: boolean;
  hasBookmaker?: boolean;
  odds: [OddsPair, OddsPair, OddsPair]; // 1, x, 2
}

export const SPORT_META: Record<
  SportType,
  { eventType: string; label: string; liveCount: number; bannerUrl: string; leagues: string[] }
> = {
  cricket: {
    eventType: "4",
    label: "Cricket",
    liveCount: 8,
    bannerUrl: "https://www.skyexch.biz/source/labels/skyexchange/desktop/images/highlight/highlight-cricket.jpg",
    leagues: [
      "CSA Provincial One-Day Challenge",
      "ICC Men's T20 World Cup",
      "ILT20",
      "Big Bash League",
      "International Twenty20 Matches",
      "Super Smash",
      "Women's Big Bash League",
    ],
  },
  soccer: {
    eventType: "1",
    label: "Soccer",
    liveCount: 28,
    bannerUrl: "https://www.skyexch.biz/source/labels/skyexchange/desktop/images/highlight/highlight-soccer.jpg",
    leagues: [
      "English Premier League",
      "Spanish La Liga",
      "Italian Serie A",
      "French Ligue 1",
      "German Bundesliga",
      "UEFA Champions League",
      "Indian Super League",
    ],
  },
  tennis: {
    eventType: "2",
    label: "Tennis",
    liveCount: 2,
    bannerUrl: "https://www.skyexch.biz/source/labels/skyexchange/desktop/images/highlight/highlight-tennis.jpg",
    leagues: [
      "ATP Challenger Tour",
      "WTA Tour",
      "ITF Men",
      "ITF Women",
    ],
  },
};

export const MATCHES: MatchEvent[] = [
  // Cricket In-Play
  {
    id: "c-1",
    sport: "cricket",
    name: "Dolphins Cricket vs Boland Cricket",
    timeText: "In-Play",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE0",
    league: "CSA Provincial One-Day Challenge",
    hasBookmaker: true,
    odds: [{ back: "1.82", lay: "1.88" }, {}, { back: "2.12", lay: "2.22" }],
  },
  {
    id: "c-2",
    sport: "cricket",
    name: "The Titans vs Imperial Lions",
    timeText: "In-Play",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE0",
    league: "CSA Provincial One-Day Challenge",
    hasFancy: true,
    odds: [{ back: "1.75", lay: "1.81" }, {}, { back: "2.24", lay: "2.34" }],
  },
  {
    id: "c-3",
    sport: "cricket",
    name: "RCB Legends (V) vs SRH Legends (V)",
    timeText: "In-Play",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE0",
    league: "International Twenty20 Matches",
    odds: [{ back: "1.95", lay: "2.02" }, {}, { back: "1.98", lay: "2.05" }],
  },
  // Cricket Today / Upcoming
  {
    id: "c-4",
    sport: "cricket",
    name: "Italy v Namibia",
    timeText: "08:45",
    isInPlay: false,
    dayGroup: "today",
    matched: "PTE1,251,901.34",
    league: "ICC Men's T20 World Cup",
    hasFancy: true,
    hasBookmaker: true,
    odds: [{ back: "2.38", lay: "2.42" }, {}, { back: "1.70", lay: "1.72" }],
  },
  {
    id: "c-5",
    sport: "cricket",
    name: "Nepal v Uganda",
    timeText: "08:45",
    isInPlay: false,
    dayGroup: "today",
    matched: "PTE14,238.00",
    league: "ICC Men's T20 World Cup",
    hasFancy: true,
    odds: [{ back: "1.32", lay: "1.35" }, {}, { back: "3.85", lay: "4.10" }],
  },
  {
    id: "c-6",
    sport: "cricket",
    name: "MI Emirates v Sharjah Warriors",
    timeText: "15:30",
    isInPlay: false,
    dayGroup: "today",
    matched: "PTE9,233.16",
    league: "ILT20",
    hasFancy: true,
    hasBookmaker: true,
    odds: [{ back: "1.64", lay: "1.66" }, {}, { back: "2.52", lay: "2.56" }],
  },
  {
    id: "c-7",
    sport: "cricket",
    name: "Australia v New Zealand",
    timeText: "2026-12-09 07:50",
    isInPlay: false,
    dayGroup: "tomorrow",
    matched: "PTE93,232.35",
    league: "International Twenty20 Matches",
    hasFancy: true,
    odds: [
      { back: "1.64", lay: "1.65" },
      { back: "9.8", lay: "10" },
      { back: "3.45", lay: "3.5" },
    ],
  },
  {
    id: "c-8",
    sport: "cricket",
    name: "Brisbane Heat v Sydney Sixers",
    timeText: "2026-12-15 13:45",
    isInPlay: false,
    dayGroup: "tomorrow",
    matched: "PTE355.46",
    league: "Big Bash League",
    odds: [{ back: "1.86", lay: "2.98" }, {}, { back: "1.5", lay: "2.16" }],
  },

  // Soccer In-Play
  {
    id: "s-1",
    sport: "soccer",
    name: "Napoli 0 - 1 Lecce",
    timeText: "In-Play 41",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE1,023,351.30",
    league: "Italian Serie A",
    odds: [
      { back: "2.22", lay: "2.24" },
      { back: "3.3", lay: "3.35" },
      { back: "3.95", lay: "4" },
    ],
  },
  {
    id: "s-2",
    sport: "soccer",
    name: "Barcelona 0 - 0 Celta Vigo",
    timeText: "In-Play 23",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE2,530,487.99",
    league: "Spanish La Liga",
    odds: [
      { back: "1.36", lay: "1.37" },
      { back: "5.9", lay: "6" },
      { back: "10", lay: "11" },
    ],
  },
  {
    id: "s-3",
    sport: "soccer",
    name: "Brentford 0 - 0 Man City",
    timeText: "In-Play 27",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE2,545,613.87",
    league: "English Premier League",
    odds: [
      { back: "3.4", lay: "3.45" },
      { back: "3.6", lay: "3.65" },
      { back: "2.3", lay: "2.32" },
    ],
  },
  {
    id: "s-4",
    sport: "soccer",
    name: "Monaco 1 - 1 Angers",
    timeText: "In-Play 42",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE278,640.81",
    league: "French Ligue 1",
    odds: [
      { back: "1.51", lay: "1.52" },
      { back: "3.95", lay: "4" },
      { back: "11", lay: "11.5" },
    ],
  },
  {
    id: "s-5",
    sport: "soccer",
    name: "Arsenal vs Chelsea",
    timeText: "20:00",
    isInPlay: false,
    dayGroup: "today",
    matched: "PTE812,440.10",
    league: "English Premier League",
    odds: [
      { back: "1.88", lay: "1.90" },
      { back: "3.7", lay: "3.75" },
      { back: "4.6", lay: "4.7" },
    ],
  },
  {
    id: "s-6",
    sport: "soccer",
    name: "Real Madrid vs Sevilla",
    timeText: "2026-12-07 21:30",
    isInPlay: false,
    dayGroup: "tomorrow",
    matched: "PTE415,120.00",
    league: "Spanish La Liga",
    odds: [
      { back: "1.42", lay: "1.44" },
      { back: "5.1", lay: "5.2" },
      { back: "8.2", lay: "8.6" },
    ],
  },

  // Tennis In-Play
  {
    id: "t-1",
    sport: "tennis",
    name: "Facundo Mena (1) 5 - 4 (1) Valerio Aboian",
    timeText: "In-Play",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE293,579.34",
    league: "ATP Challenger Tour",
    odds: [{ back: "1.62", lay: "1.66" }, {}, { back: "2.52", lay: "2.60" }],
  },
  {
    id: "t-2",
    sport: "tennis",
    name: "Carlos Maria Zarate (0) 3 - 2 (0) Nicolas Kicker",
    timeText: "In-Play",
    isInPlay: true,
    dayGroup: "inplay",
    matched: "PTE46,111.31",
    league: "ATP Challenger Tour",
    odds: [{ back: "2.18", lay: "2.24" }, {}, { back: "1.80", lay: "1.85" }],
  },
  {
    id: "t-3",
    sport: "tennis",
    name: "Jannik Sinner vs Carlos Alcaraz",
    timeText: "19:15",
    isInPlay: false,
    dayGroup: "today",
    matched: "PTE520,800.00",
    league: "ATP Challenger Tour",
    odds: [{ back: "1.78", lay: "1.80" }, {}, { back: "2.24", lay: "2.28" }],
  },
  {
    id: "t-4",
    sport: "tennis",
    name: "Iga Swiatek vs Aryna Sabalenka",
    timeText: "2026-12-07 17:00",
    isInPlay: false,
    dayGroup: "tomorrow",
    matched: "PTE198,310.50",
    league: "WTA Tour",
    odds: [{ back: "1.91", lay: "1.94" }, {}, { back: "2.06", lay: "2.10" }],
  },
];

