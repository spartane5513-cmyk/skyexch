export interface GameCardItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  showPlayNow?: boolean;
  isSports?: boolean;
  width: number;
  height: number;
}

export const HERO_BANNER = {
  image: "https://skyexch.ind.in/wp-content/uploads/2025/12/Sky-Exchange-Online-Betting-ID-1.webp",
  alt: "Sky Exchange Online Betting ID",
};

export const ROW1_CARDS: GameCardItem[] = [
  {
    id: "sports",
    title: "Sports",
    image: "https://skyexch.ind.in/wp-content/uploads/2026/11/1.jpg",
    alt: "Sports action",
    showPlayNow: true,
    isSports: true,
    width: 730,
    height: 280,
  },
  {
    id: "virtual-game",
    title: "Virtual Game",
    image: "https://skyexch.ind.in/wp-content/uploads/2026/11/2.jpg",
    alt: "Virtual Game",
    showPlayNow: false,
    width: 730,
    height: 280,
  },
];

export const ROW2_CARDS: GameCardItem[] = [
  {
    id: "evo",
    title: "EVO",
    image: "https://skyexch.ind.in/wp-content/uploads/2026/11/1-1.jpg",
    alt: "Evolution",
    showPlayNow: true,
    width: 360,
    height: 280,
  },
  {
    id: "ezugi",
    title: "EZUGI",
    image: "https://skyexch.ind.in/wp-content/uploads/2026/11/2-1.jpg",
    alt: "Ezugi",
    showPlayNow: true,
    width: 360,
    height: 280,
  },
  {
    id: "slots",
    title: "SLOTS",
    image: "https://skyexch.ind.in/wp-content/uploads/2026/11/3.jpg",
    alt: "Royal Gaming",
    showPlayNow: true,
    width: 730,
    height: 280,
  },
];

export const GRID_CARDS: GameCardItem[] = [
  { id: "live-casino", title: "Live Casino", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/3-1.jpg", alt: "Live Casino", showPlayNow: true, width: 360, height: 280 },
  { id: "spribe", title: "Spribe", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/4.jpg", alt: "Spribe", showPlayNow: true, width: 360, height: 280 },
  { id: "blackjack", title: "Blackjack", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/5.jpg", alt: "Blackjack", showPlayNow: true, width: 360, height: 280 },
  { id: "7-up-down", title: "7 Up Down", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/6.jpg", alt: "7 Up Down", showPlayNow: true, width: 360, height: 280 },
  { id: "andar-bahar", title: "Andar Bahar", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/7.jpg", alt: "Andar Bahar", showPlayNow: true, width: 360, height: 280 },
  { id: "supernowa", title: "Supernowa", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/8.jpg", alt: "Supernowa", showPlayNow: true, width: 360, height: 280 },
  { id: "7mojos", title: "7mojos", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/9.jpg", alt: "7mojos", showPlayNow: true, width: 360, height: 280 },
  { id: "horsebook", title: "HORSEBOOK", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/10.jpg", alt: "HORSEBOOK", showPlayNow: true, width: 360, height: 280 },
  { id: "mine-sweeper", title: "Mine Sweeper", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/11.jpg", alt: "Mine Sweeper", showPlayNow: true, width: 360, height: 280 },
  { id: "teen-patti-ind", title: "Teen Patti IND", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/12.jpg", alt: "Teen Patti IND", showPlayNow: true, width: 360, height: 280 },
  { id: "3patti", title: "3Patti", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/13.jpg", alt: "3Patti", showPlayNow: true, width: 360, height: 280 },
  { id: "7-down", title: "7 Down", image: "https://skyexch.ind.in/wp-content/uploads/2026/11/14.jpg", alt: "7 Down", showPlayNow: true, width: 360, height: 280 },
];

export const FAQ_ITEMS = [
  {
    q: "What is Sky Exchange?",
    a: "Sky Exchange (Skyexch) is India’s trusted online sports betting and live casino exchange platform offering instant Skyexch IDs for Cricket, Soccer, Tennis, Live Casino, and Virtual Games.",
  },
  {
    q: "How can I get a Sky Exchange ID?",
    a: "Click on 'Sign up' or 'Get Skyexch ID Now' to connect directly with our official WhatsApp support (+91 7424955761) and receive your verified Sky Exchange ID within minutes.",
  },
  {
    q: "Is Sky Exchange safe and secure?",
    a: "Yes, Sky Exchange uses encrypted connections and verified payment gateways for fast, secure deposits and withdrawals 24/7.",
  },
  {
    q: "What sports and casino games are available?",
    a: "You can bet on Cricket (IPL, World Cup, T20s), Soccer, Tennis, Basketball, E-Soccer, Virtual Cricket, plus Live Casino tables from Evolution (EVO), Ezugi, Spribe, Teen Patti, Andar Bahar, and Slots.",
  },
  {
    q: "How fast are deposits and withdrawals?",
    a: "Deposits and withdrawals are processed 24/7 via UPI, IMPS, NetBanking, and Paytm through our official WhatsApp desk.",
  },
  {
    q: "Can I use Sky Exchange on mobile?",
    a: "Yes, the Sky Exchange website is fully responsive on Android and iOS browsers, and you can also request the latest Skyexch APK from our support team.",
  },
];
