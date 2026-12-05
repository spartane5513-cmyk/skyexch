export interface PromoSlide {
  id: string;
  image: string;
  alt: string;
}

export interface GameHallCard {
  id: string;
  title: string;
  image: string;
  colSpan: 1 | 2;
  isSports?: boolean;
  isBlog?: boolean;
}

export const PROMO_SLIDES: PromoSlide[] = [
  {
    id: "promo-1",
    image: "https://www.skyexch.biz/source/labels/skyexchange/mobile/images/promo/01.jpg",
    alt: "SKYEXCH GET YOUR ONLINE ID ON INDIA'S BIGGEST EXCHANGE — 5% BONUS ON FIRST DEPOSIT",
  },
  {
    id: "promo-2",
    image: "https://www.skyexch.biz/source/labels/skyexchange/mobile/images/promo/02.jpg",
    alt: "SKYEXCH Promotions & Live Casino",
  },
];

const BASE_IMG = "https://www.skyexch.biz/source/share/mobile/images/gamehall/";

export const GAMEHALL_CARDS: GameHallCard[] = [
  { id: "sports", title: "Sports", image: `${BASE_IMG}banner_sports.png`, colSpan: 2, isSports: true },
  { id: "blog", title: "", image: `${BASE_IMG}banner_skyexchangeBlog.png`, colSpan: 2, isBlog: true },
  { id: "evo", title: "EVO", image: `${BASE_IMG}banner_evo-half.png`, colSpan: 1 },
  { id: "smartsoft", title: "Smartsoft", image: `${BASE_IMG}banner_smartsoft-half.png`, colSpan: 1 },
  { id: "royalgaming", title: "Royal Gaming", image: `${BASE_IMG}banner_royalgaming.png`, colSpan: 2 },
  { id: "ezugi", title: "EZUGI", image: `${BASE_IMG}banner_ezugi-half.png`, colSpan: 1 },
  { id: "live-casino", title: "Live Casino", image: `${BASE_IMG}banner_casino-half.png`, colSpan: 1 },
  { id: "aviatorx", title: "AVIATORX", image: `${BASE_IMG}banner_aviator_xtreme-half.png`, colSpan: 1 },
  { id: "mines", title: "Mines", image: `${BASE_IMG}banner_mines-half.png`, colSpan: 1 },
  { id: "kitex", title: "KiteX", image: `${BASE_IMG}banner_kitex-half.png`, colSpan: 1 },
  { id: "turbo-vortex", title: "Turbo Vortex", image: `${BASE_IMG}banner_turbo_vortex-half.png`, colSpan: 1 },
  { id: "spribe", title: "Spribe", image: `${BASE_IMG}banner_spribe.png`, colSpan: 1 },
  { id: "blackjack", title: "Blackjack", image: `${BASE_IMG}banner_blackjack-half.png`, colSpan: 1 },
  { id: "7up7down-rg", title: "7 Up Down", image: `${BASE_IMG}royalgaming_banner_7up7down-half.png`, colSpan: 1 },
  { id: "andar-bahar-vr", title: "Andar Bahar VR", image: `${BASE_IMG}royalgaming_banner_andarBaharVR-half.png`, colSpan: 1 },
  { id: "supernowa", title: "Supernowa", image: `${BASE_IMG}banner_supernowa-half.png`, colSpan: 1 },
  { id: "7mojos", title: "7mojos", image: `${BASE_IMG}banner_7mojos-half.png`, colSpan: 1 },
  { id: "horsebook", title: "HORSEBOOK", image: `${BASE_IMG}banner_horsebook-half.png`, colSpan: 1 },
  { id: "minesweeper", title: "Minesweeper", image: `${BASE_IMG}banner_minesweeper-half.png`, colSpan: 1 },
  { id: "teen-patti-rg", title: "Teen Patti", image: `${BASE_IMG}royalgaming_banner_teenPatti-half.png`, colSpan: 1 },
  { id: "super-over-vr", title: "Super Over VR", image: `${BASE_IMG}royalgaming_banner_superOverVR-half.png`, colSpan: 1 },
  { id: "teenpatti-2020", title: "TeenPatti 20-20", image: `${BASE_IMG}banner_TeenPatti2020-half.png`, colSpan: 1 },
  { id: "numberking", title: "NumberKing", image: `${BASE_IMG}banner_NumberKing-half.png`, colSpan: 1 },
  { id: "big-small", title: "Big small", image: `${BASE_IMG}banner_BigSmall-half.png`, colSpan: 1 },
  { id: "teenpatti-joker", title: "TeenPatti Joker", image: `${BASE_IMG}banner_TeenPattiJoker-half.png`, colSpan: 1 },
  { id: "7up7down-jili", title: "7up7down", image: `${BASE_IMG}banner_7up7down-half.png`, colSpan: 1 },
  { id: "dragon-tiger-jili", title: "Dragon & Tiger", image: `${BASE_IMG}banner_DragonNTiger-half.png`, colSpan: 1 },
  { id: "auto-roulette", title: "Auto Roulette", image: `${BASE_IMG}royalgaming_banner_autoRoulette-half.png`, colSpan: 1 },
  { id: "dus-ka-dum", title: "Dus Ka Dum (Cards) VR", image: `${BASE_IMG}royalgaming_banner_DusKaDumVR-half.png`, colSpan: 1 },
  { id: "callbreak-quick", title: "Callbreak Quick", image: `${BASE_IMG}banner_CallbreakQuick-half.png`, colSpan: 1 },
  { id: "sic-bo-jili", title: "Sic Bo", image: `${BASE_IMG}banner_SicBo-Jili-half.png`, colSpan: 1 },
  { id: "baccarat", title: "Baccarat", image: `${BASE_IMG}banner_Baccarat-half.png`, colSpan: 1 },
  { id: "bonus-dice", title: "Bonus Dice", image: `${BASE_IMG}banner_BonusDice-half.png`, colSpan: 1 },
  { id: "heist", title: "Heist", image: `${BASE_IMG}banner_Heist-half.png`, colSpan: 1 },
  { id: "5-card-poker", title: "5 Card Poker", image: `${BASE_IMG}banner_5CardPoker-half.png`, colSpan: 1 },
  { id: "color-game", title: "Color Game", image: `${BASE_IMG}banner_ColorGame-half.png`, colSpan: 1 },
  { id: "32-cards", title: "32 Cards", image: `${BASE_IMG}banner_32card-half.png`, colSpan: 1 },
  { id: "rummy", title: "Rummy", image: `${BASE_IMG}banner_rummy-half.png`, colSpan: 1 },
  { id: "dragon-tiger-rg", title: "Dragon Tiger", image: `${BASE_IMG}royalgaming_banner_dragonTiger-half.png`, colSpan: 1 },
  { id: "worli-matka-vr", title: "Worli Matka VR", image: `${BASE_IMG}royalgaming_banner_worliMatkaVR-half.png`, colSpan: 1 },
  { id: "betgames", title: "BetGames", image: `${BASE_IMG}banner_betgames-half.png`, colSpan: 1 },
  { id: "andar-bahar", title: "Andar Bahar", image: `${BASE_IMG}banner_andarBahar-half.png`, colSpan: 1 },
  { id: "sicbo", title: "Sicbo", image: `${BASE_IMG}banner_sicbo-half.png`, colSpan: 1 },
  { id: "7-up-7-down", title: "7 UP 7 Down", image: `${BASE_IMG}banner_sevenUpDown-half.png`, colSpan: 1 },
  { id: "coin-toss", title: "Coin Toss", image: `${BASE_IMG}banner_CoinToss-half.png`, colSpan: 1 },
  { id: "teen-patti", title: "Teen Patti", image: `${BASE_IMG}banner_teenPatti-half.png`, colSpan: 1 },
  { id: "card-matka", title: "Card Matka", image: `${BASE_IMG}banner_cardMatka-half.png`, colSpan: 1 },
  { id: "number-matka", title: "Number Matka", image: `${BASE_IMG}banner_numberMatka-half.png`, colSpan: 1 },
];

