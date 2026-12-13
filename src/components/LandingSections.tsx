"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { openWhatsApp } from "@/utils/whatsapp";

const BASE = "/images/wp-content/uploads/";

function CtaButton({ centered = false }: { centered?: boolean }) {
  return (
    <div className={centered ? "flex justify-center mt-[18px]" : "mt-[18px]"}>
      <button
        type="button"
        onClick={() => openWhatsApp("Hello, I want to get my Skyexch ID.")}
        className="bg-[#ffc107] hover:bg-[#f1b800] text-black font-bold text-[14px] px-[26px] py-[11px] rounded-[5px] cursor-pointer border-0"
      >
        Get Skyexch ID
      </button>
    </div>
  );
}

function IconListItem({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  const isGif = icon.endsWith(".gif");
  return (
    <div className="flex items-start gap-[14px]">
      <Image
        src={icon}
        alt=""
        width={53}
        height={53}
        unoptimized={isGif}
        className="w-[53px] h-[53px] object-contain shrink-0"
      />
      <div>
        <h3 className="text-[16px] font-bold text-white m-0 mb-[4px]">
          {title}
        </h3>
        <p className="text-[14px] text-[#dddddd] m-0 whitespace-pre-line leading-[1.6]">
          {text}
        </p>
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: "1. How do I log in to Sky Exchange?",
    a: "Visit the official site or open the app, enter your Sky Exchange ID and password or OTP, and click “Login.” You can also use fingerprint or face unlock on the app.",
  },
  {
    q: "2. Can I register without sharing my documents?",
    a: "Yes, you can get your Sky Exchange ID quickly via WhatsApp without lengthy paperwork. Just message our official support team to start.",
  },
  {
    q: "3. How can I get my Sky Exchange betting ID?",
    a: "Contact Sky Exchange support via WhatsApp or live chat. Share your details, and your betting ID will be activated instantly.",
  },
  {
    q: "4. Is the Sky Exchange app safe?",
    a: "Yes, the app is fully encrypted, supports secure logins, and is regularly updated to ensure smooth betting.",
  },
  {
    q: "5. What are the withdrawal options on Sky Exchange?",
    a: "You can withdraw through UPI, bank transfer, or net banking. Most withdrawals are processed instantly.",
  },
  {
    q: "6. Can I place bets without downloading the app?",
    a: "Yes, the web version of Sky Exchange allows full access to all betting features.",
  },
];

const BLOG_POSTS = [
  {
    slug: "how-sky-exchange-keeps-its-platform-simple-and-accessible",
    title: "How Sky Exchange Keeps Its Platform Simple and Accessible",
    image: `${BASE}2026/12/492-300x175.webp`,
    date: "December 5, 2026",
    excerpt:
      "Today’s digital environment is focused on convenience, accessibility, and simple online experiences. People increasingly depend on digital platforms to explore information, access different services, and",
  },
  {
    slug: "how-sky-exchange-helps-users-get-started-more-easily",
    title: "How Sky Exchange Helps Users Get Started More Easily",
    image: `${BASE}2026/12/493-300x175.webp`,
    date: "December 2, 2026",
    excerpt:
      "Today’s digital world is all about convenience, accessibility and the delivery of a simple online experience. People are increasingly reliant on the digital world to",
  },
  {
    slug: "how-sky-exchange-helps-users-find-what-they-need-more-easily",
    title: "How Sky Exchange Helps Users Find What They Need More Easily",
    image: `${BASE}2026/11/491-300x175.webp`,
    date: "November 28, 2026",
    excerpt:
      "Today’s world makes website accessibility and the organisation of information a key part of the digital experience. Users will generally prefer a platform where they",
  },
];

export default function LandingSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full max-w-[1140px] mx-auto px-[8px] sm:px-[16px] pt-[28px] space-y-[48px] text-white">
      {/* Section 2: Intro */}
      <section className="text-center max-w-[960px] mx-auto">
        <h1 className="text-[24px] sm:text-[32px] font-bold text-white mb-[14px]">
          Trusted Sports and Online Casino Betting ID
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#dddddd] leading-[1.7] m-0">
          Sky Exchange is one of India’s leading online betting platforms,
          offering users a trusted environment to place bets on sports, casino
          games, and more. With a user base of thousands and years of experience
          in the betting industry, Sky Exchange has built a solid reputation for
          being reliable, fast, and fully secure. Whether you’re into IPL
          cricket, football, or roulette, Sky Exchange provides a seamless and
          enjoyable betting experience, available 24/7 across devices.
        </p>
        <CtaButton centered />
      </section>

      {/* Section 3: What Makes Sky Exchange Stand Out? */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white mb-[18px]">
            What Makes Sky Exchange Stand Out?
          </h2>
          <div className="space-y-[16px]">
            <IconListItem
              icon={`${BASE}2025/05/icons8-one-64.webp`}
              title="Safe & Legal"
              text="Sky Exchange follows all compliance protocols for a secure and legal betting environment in India."
            />
            <IconListItem
              icon={`${BASE}2025/05/icons8-2-64.webp`}
              title="Multi-Sport Coverage"
              text="From cricket and football to tennis and basketball, enjoy access to real-time markets and live odds."
            />
            <IconListItem
              icon={`${BASE}2025/05/icons8-three-64.webp`}
              title="Live Casino & Real Money Games"
              text="Play classic casino games with live dealers including Teen Patti, Andar Bahar, Poker, and more."
            />
            <IconListItem
              icon={`${BASE}2025/05/icons8-four-64.webp`}
              title="Instant Withdrawals"
              text="Fast payout system ensures your winnings are transferred directly to your account without delays."
            />
          </div>
          <p className="text-[14px] text-[#dddddd] mt-[16px]">
            Join Sky Exchange today and enjoy a world of live betting, trusted
            transactions, and non-stop entertainment!
          </p>
          <CtaButton />
        </div>
        <div>
          <Image
            src={`${BASE}2025/05/Sky-Exchange-Betting-Exchange-in-India.webp`}
            alt="Sky Exchange - Betting Exchange in India"
            width={550}
            height={367}
            className="w-full h-auto rounded-[6px] block"
          />
        </div>
      </section>

      {/* Section 4: What is Sky Exchange? */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div className="order-2 lg:order-1">
          <Image
            src={`${BASE}2025/05/What-is-Sky-Exchange.webp`}
            alt="What is Sky Exchange"
            width={550}
            height={367}
            className="w-full h-auto rounded-[6px] block"
          />
        </div>
        <div className="order-1 lg:order-2 space-y-[12px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            What is Sky Exchange?
          </h2>
          <div>
            <h3 className="text-[16px] font-bold text-[#ffc107] mb-[4px]">
              Comprehensive Online Betting Platform
            </h3>
            <p className="text-[14px] text-[#dddddd] m-0 leading-[1.65]">
              Sky Exchange is a digital betting exchange that enables players to
              bet against each other rather than against a bookmaker. It is
              designed to provide more competitive odds, higher returns, and
              better transparency. Operated by professionals with years of
              experience, Sky Exchange serves as an all-in-one platform for both
              novice and expert bettors in India.
            </p>
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-[#ffc107] mb-[4px]">
              How Sky Exchange Works
            </h3>
            <p className="text-[14px] text-[#dddddd] m-0 leading-[1.65]">
              Unlike traditional sportsbooks, betting exchanges allow users to
              offer odds to others and place back or lay bets. This system gives
              players more control, flexibility, and better market options.
            </p>
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-[#ffc107] mb-[4px]">
              Benefits of Betting with Sky Exchange
            </h3>
            <p className="text-[14px] text-[#dddddd] m-0 leading-[1.65]">
              Higher Odds: Better profit margins due to peer-to-peer betting
              structure.
              <br />
              Transparency: No hidden fees or ambiguous terms—every bet is
              recorded and visible.
              <br />
              Multiple Market Access: Bet on everything from cricket to eSports
              and global events.
            </p>
          </div>
          <p className="text-[14px] text-[#dddddd] m-0">
            Sky Exchange ensures fairness, safety, and performance across
            devices. You get not just a betting platform—but a community to
            engage with.
          </p>
          <CtaButton />
        </div>
      </section>

      {/* Section 5: Sky Exchange Casino Betting (2-col) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div className="space-y-[14px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            Sky Exchange Casino Betting
          </h2>
          <h3 className="text-[16px] font-bold text-[#ffc107] m-0">
            Enjoy Live Casino Games from Anywhere in India
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0 leading-[1.65]">
            Sky Exchange offers an immersive live casino experience, combining
            traditional table games with modern digital convenience. Users can
            play real-money games hosted by professional live dealers from the
            comfort of their homes.
          </p>
          <IconListItem
            icon={`${BASE}2025/05/icons8-one-64.webp`}
            title="Popular Casino Games Available"
            text={
              "Teen Patti: India’s favorite card game is now live 24/7.\nAndar Bahar: Bet and win instantly with real dealers.\nLive Poker: Bluff, bet, and win in interactive poker rooms.\nRoulette & Blackjack: Classic games with high win potential."
            }
          />
          <IconListItem
            icon={`${BASE}2025/05/icons8-2-64.webp`}
            title="Features of Sky Exchange Live Casino"
            text={
              "Real-Time Streaming: HD video and smooth streaming for uninterrupted gameplay.\nFair Play Guaranteed: Certified RNGs and real dealers ensure honest results.\nEasy Interface: User-friendly design for players of all experience levels."
            }
          />
          <p className="text-[14px] text-[#dddddd] m-0">
            Sky Exchange gives casino lovers a professional-grade experience
            right from their smartphones or desktops.
          </p>
          <CtaButton />
        </div>
        <div>
          <Image
            src={`${BASE}2025/05/Sky-Exchange-Casino-Betting.webp`}
            alt="Sky Exchange Casino Betting"
            width={550}
            height={367}
            className="w-full h-auto rounded-[6px] block"
          />
        </div>
      </section>

      {/* Section 6: Casino Grids */}
      <section className="text-center space-y-[18px]">
        <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
          Sky Exchange Casino Betting
        </h2>
        <h3 className="text-[16px] font-bold text-[#ffc107]">
          Enjoy Live Casino Games from Anywhere in India
        </h3>
        <p className="text-[14px] text-[#dddddd] max-w-[820px] mx-auto">
          Sky Exchange offers an immersive live casino experience, combining
          traditional table games with modern digital convenience. Users can
          play real-money games hosted by professional live dealers from the
          comfort of their homes.
        </p>

        <h3 className="text-[17px] font-bold text-white pt-[6px]">
          Popular Casino Games Available
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {[
            { icon: `${BASE}2025/05/icons8-cards-100-1.webp`, title: "Teen Patti", desc: "India’s favorite card game is now live 24/7." },
            { icon: `${BASE}2025/05/icons8-baccarat-100.webp`, title: "Andar Bahar", desc: "Bet and win instantly with real dealers." },
            { icon: `${BASE}2025/05/icons8-blackjack-100.webp`, title: "Live Poker", desc: "Bluff, bet, and win in interactive poker rooms" },
            { icon: `${BASE}2025/05/icons8-roulette-100-1.webp`, title: "Roulette & Blackjack", desc: "Classic games with high win potential" },
          ].map((c) => (
            <div key={c.title} className="bg-[#111111] border border-[#262626] rounded-[6px] p-[16px] flex flex-col items-center">
              <Image src={c.icon} alt="" width={48} height={48} className="mb-[10px]" />
              <h3 className="text-[15px] font-bold text-white mb-[4px]">{c.title}</h3>
              <p className="text-[13px] text-[#cccccc] m-0">{c.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-[17px] font-bold text-white pt-[8px]">
          Features of Sky Exchange Live Casino
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          {[
            { icon: `${BASE}2025/05/icons8-live-100-3.webp`, title: "Real-Time Streaming", desc: "HD video and smooth streaming for uninterrupted gameplay." },
            { icon: `${BASE}2025/05/icons8-bolt-100.webp`, title: "Fair Play Guaranteed", desc: "Certified RNGs and real dealers ensure honest results." },
            { icon: `${BASE}2025/05/icons8-dragon-100.webp`, title: "Easy Interface", desc: "User-friendly design for players of all experience levels." },
          ].map((c) => (
            <div key={c.title} className="bg-[#111111] border border-[#262626] rounded-[6px] p-[18px] flex flex-col items-center">
              <Image src={c.icon} alt="" width={70} height={70} className="mb-[10px]" />
              <h3 className="text-[15px] font-bold text-white mb-[4px]">{c.title}</h3>
              <p className="text-[13px] text-[#cccccc] m-0">{c.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-[14px] text-[#dddddd]">
          Sky Exchange gives casino lovers a professional-grade experience right
          from their smartphones or desktops.
        </p>
        <CtaButton centered />
      </section>

      {/* Section 7: Sports Betting Grids */}
      <section className="text-center space-y-[18px]">
        <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
          Sky Exchange Sports Betting
        </h2>
        <h3 className="text-[16px] font-bold text-[#ffc107]">
          Bet on Cricket, Football, Tennis, and More
        </h3>
        <p className="text-[14px] text-[#dddddd] max-w-[820px] mx-auto">
          Sky Exchange covers all major sports and tournaments. From IPL to FIFA
          and Wimbledon to the NBA, users can bet on both domestic and
          international events with real-time odds and live match tracking.
        </p>

        <h3 className="text-[17px] font-bold text-white pt-[6px]">
          Top Sports Categories
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {[
            { icon: `${BASE}2025/05/icons8-bat-100.webp`, title: "Cricket Betting", desc: "Bet on IPL, ICC, BBL, and other major leagues." },
            { icon: `${BASE}2025/05/icons8-football-100.webp`, title: "Football Betting", desc: "Place bets on EPL, La Liga, World Cup, and more" },
            { icon: `${BASE}2025/05/icons8-tennis-100-1.webp`, title: "Tennis Betting", desc: "Wager on Grand Slams, ATP, WTA matches." },
            { icon: `${BASE}2025/05/horse-racing-1.gif`, title: "Horse Racing & More", desc: "Includes kabaddi, basketball, and niche sports.", gif: true },
          ].map((c) => (
            <div key={c.title} className="bg-[#111111] border border-[#262626] rounded-[6px] p-[16px] flex flex-col items-center">
              <Image src={c.icon} alt="" width={48} height={48} unoptimized={c.gif} className="mb-[10px]" />
              <h3 className="text-[15px] font-bold text-white mb-[4px]">{c.title}</h3>
              <p className="text-[13px] text-[#cccccc] m-0">{c.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-[17px] font-bold text-white pt-[8px]">
          Live Sports Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          {[
            { icon: `${BASE}2025/05/b5233b64-62a2-4179-bd3b-e90f571e02ae.webp`, title: "In-Play Betting", desc: "Place bets as the action unfolds live." },
            { icon: `${BASE}2025/05/icons8-bolt-100.webp`, title: "Instant Updates", desc: "Real-time statistics and scores." },
            { icon: `${BASE}2025/05/icons8-secure-100.webp`, title: "Secure Transactions", desc: "Every bet and transaction is safe and encrypted." },
          ].map((c) => (
            <div key={c.title} className="bg-[#111111] border border-[#262626] rounded-[6px] p-[18px] flex flex-col items-center">
              <Image src={c.icon} alt="" width={70} height={70} className="mb-[10px] object-contain" />
              <h3 className="text-[15px] font-bold text-white mb-[4px]">{c.title}</h3>
              <p className="text-[13px] text-[#cccccc] m-0">{c.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-[14px] text-[#dddddd]">
          Sky Exchange is your one-stop solution for all your sports betting
          needs in India.
        </p>
        <CtaButton centered />
      </section>

      {/* Section 8: Sky Exchange Register */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div className="space-y-[12px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            Sky Exchange Register
          </h2>
          <h3 className="text-[16px] font-bold text-[#ffc107] m-0">
            Easy Account Creation for New Players
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0">
            Registering on Sky Exchange is simple, fast, and open to all Indian
            users above 18. Whether you&apos;re a beginner or an experienced
            bettor, getting started takes just a few minutes.
          </p>
          <h3 className="text-[16px] font-bold text-white pt-[4px]">
            Step-by-Step Registration Guide
          </h3>
          <div className="space-y-[12px]">
            <IconListItem icon={`${BASE}2025/05/icons8-one-64.webp`} title="Visit the Sky Exchange Website or App" text="Start by opening the official Sky Exchange website or downloading the app. Make sure you're on the authentic platform to avoid scams." />
            <IconListItem icon={`${BASE}2025/05/icons8-2-64.webp`} title="Click on ‘Register’" text="You’ll find the Register or Sign Up button at the top right of the homepage. Click it to begin the process." />
            <IconListItem icon={`${BASE}2025/05/icons8-three-64.webp`} title="Enter Basic Details" text="Fill in your full name, mobile number, email address, and date of birth. This information helps verify your identity and protects your account." />
            <IconListItem icon={`${BASE}2025/05/icons8-four-64.webp`} title="Choose Username & Password" text="Select a secure and unique username. Create a strong password containing letters, numbers, and special characters" />
            <IconListItem icon={`${BASE}2025/05/icons8-5-64.webp`} title="Agree to Terms" text="Tick the box confirming that you accept Sky Exchange’s terms, privacy policy, and are of legal age to use the platform." />
            <IconListItem icon={`${BASE}2025/05/icons8-6-100-4.webp`} title="Verify via OTP" text="An OTP will be sent to your mobile or email. Enter it to complete your registration" />
          </div>
          <p className="text-[14px] text-[#dddddd]">
            Once your registration is verified, you can log in, deposit money,
            and start placing bets on your favorite games and sports instantly.
          </p>
          <CtaButton />
        </div>
        <div>
          <Image src={`${BASE}2025/05/Sky-Exchange-Register.webp`} alt="Sky Exchange Register" width={550} height={367} className="w-full h-auto rounded-[6px] block" />
        </div>
      </section>

      {/* Section 9: Sky Exchange Login */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div className="order-2 lg:order-1">
          <Image src={`${BASE}2025/05/Sky-Exchange-Login.webp`} alt="Sky Exchange Login" width={550} height={367} className="w-full h-auto rounded-[6px] block" />
        </div>
        <div className="order-1 lg:order-2 space-y-[14px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            Sky Exchange Login
          </h2>
          <h3 className="text-[16px] font-bold text-[#ffc107] m-0">
            Simple and Secure Access to Your Betting Account
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0">
            Logging into Sky Exchange is quick, secure, and user-friendly. With
            multiple login options and high-level encryption, your personal data
            and account remain protected at all times.
          </p>
          <IconListItem
            icon={`${BASE}2025/05/icons8-one-64.webp`}
            title="Login Methods Available"
            text={"Username & Password: Standard Sky Exchange login using your registered credentials.\nOTP Verification: Login via mobile OTP for added security.\nApp-Based Login: Direct login through the Sky Exchange mobile app."}
          />
          <IconListItem
            icon={`${BASE}2025/05/icons8-2-64.webp`}
            title="Login Support & Recovery"
            text={"Forgot password? Easily reset via your registered mobile number.\nLocked out? Reach out to 24/7 support via chat, WhatsApp, or phone."}
          />
          <p className="text-[14px] text-[#dddddd] m-0">
            Sky Exchange ensures every user has uninterrupted access to their
            betting account with complete peace of mind.
          </p>
          <CtaButton />
        </div>
      </section>

      {/* Section 10: How to Place Bet on Sky Exchange */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div className="space-y-[12px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            How to Place Bet on Sky Exchange
          </h2>
          <h3 className="text-[16px] font-bold text-[#ffc107] m-0">
            Place Your First Bet in Just a Few Steps
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0">
            Sky Exchange makes betting easy for both new and seasoned users.
            Here&apos;s a quick guide to help you start:
          </p>
          <h3 className="text-[16px] font-bold text-white pt-[4px]">
            Step-by-Step Guide
          </h3>
          <div className="space-y-[12px]">
            <IconListItem icon={`${BASE}2025/05/icons8-one-64.webp`} title="Log in to Your Account" text="Use your registered credentials or OTP to access your account." />
            <IconListItem icon={`${BASE}2025/05/icons8-2-64.webp`} title="Choose a Market" text="Navigate to the Sports or Casino tab. Select your preferred game — cricket, football, Teen Patti, etc." />
            <IconListItem icon={`${BASE}2025/05/icons8-three-64.webp`} title="Analyze Odds" text="Check the live odds available for your chosen event. Sky Exchange offers both back and lay options in sports betting." />
            <IconListItem icon={`${BASE}2025/05/icons8-four-64.webp`} title="Enter Stake Amount" text="Decide how much you want to bet. Make sure it fits within your budget." />
            <IconListItem icon={`${BASE}2025/05/icons8-5-64.webp`} title="Confirm Your Bet" text="Click on the odds and confirm your bet in the pop-up window. Once confirmed, your bet is placed!" />
            <IconListItem icon={`${BASE}2025/05/icons8-6-100-4.webp`} title="Tips for Smart Betting" text={"Always check team/player stats before betting.\nUse live betting options for better predictions.\nSet limits to maintain responsible gaming habits."} />
          </div>
          <p className="text-[14px] text-[#dddddd]">
            Sky Exchange offers a smooth and interactive platform, making
            betting enjoyable and risk-controlled.
          </p>
          <CtaButton />
        </div>
        <div>
          <Image src={`${BASE}2025/05/How-to-Place-Bet-on-Sky-Exchange.webp`} alt="How to Place Bet on Sky Exchange" width={550} height={367} className="w-full h-auto rounded-[6px] block" />
        </div>
      </section>

      {/* Section 11: Welcome Bonuses */}
      <section className="text-center space-y-[18px]">
        <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
          Sky Exchange Welcome Bonuses
        </h2>
        <h3 className="text-[16px] font-bold text-[#ffc107]">
          Get Rewarded Right from the Start
        </h3>
        <p className="text-[14px] text-[#dddddd] max-w-[820px] mx-auto">
          Sky Exchange offers exciting bonuses and promotions to reward both new
          and returning users. These bonuses enhance your bankroll and allow you
          to explore the platform risk-free.
        </p>
        <h3 className="text-[17px] font-bold text-white">
          Types of Bonuses Offered
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {[
            { icon: `${BASE}2025/05/icons8-bat-100.webp`, title: "Welcome Bonus", desc: "New users get a bonus when they make their first deposit. This bonus can be used across sports or casino sections." },
            { icon: `${BASE}2025/05/icons8-football-100.webp`, title: "Deposit Match Offers", desc: "Get up to 100% extra on select deposits. For example, deposit ₹1,000 and get ₹1,000 as bonus cash." },
            { icon: `${BASE}2025/05/icons8-tennis-100-1.webp`, title: "Cashback Promotions", desc: "Receive weekly cashback on net losses, helping reduce your risk." },
            { icon: `${BASE}2025/05/horse-racing-1.gif`, title: "Referral Rewards", desc: "Refer friends and earn commission or bonus every time they place bets", gif: true },
          ].map((c) => (
            <div key={c.title} className="bg-[#111111] border border-[#262626] rounded-[6px] p-[16px] flex flex-col items-center">
              <Image src={c.icon} alt="" width={48} height={48} unoptimized={c.gif} className="mb-[10px]" />
              <h3 className="text-[15px] font-bold text-white mb-[4px]">{c.title}</h3>
              <p className="text-[13px] text-[#cccccc] m-0">{c.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-left max-w-[700px] mx-auto bg-[#111111] border border-[#262626] rounded-[6px] p-[18px]">
          <h3 className="text-[16px] font-bold text-white mb-[8px]">
            How to Claim
          </h3>
          <ul className="list-disc pl-[20px] space-y-[4px] text-[14px] text-[#dddddd] m-0">
            <li>Register and make a qualifying deposit.</li>
            <li>Check the “Promotions” section or talk to support.</li>
            <li>
              Fulfill any wagering requirements before withdrawing the bonus.
            </li>
          </ul>
          <p className="text-[13px] text-[#aaaaaa] mt-[10px] mb-0">
            Bonuses vary regularly, so stay updated through official Sky
            Exchange notifications
          </p>
        </div>
        <CtaButton centered />
      </section>

      {/* Section 12: Get SkyExchange ID Online */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div className="space-y-[12px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            Get SkyExchange ID Online
          </h2>
          <h3 className="text-[16px] font-bold text-[#ffc107] m-0">
            Your Gateway to Real-Money Betting
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0">
            To place real bets, you need a verified Sky Exchange betting ID.
            It’s fast, secure, and can be obtained online with minimal steps.
          </p>
          <h3 className="text-[16px] font-bold text-white pt-[4px]">
            How to Get a Sky Exchange ID
          </h3>
          <div className="space-y-[12px]">
            <IconListItem icon={`${BASE}2025/05/icons8-one-64.webp`} title="Contact Official Agent or Support" text="Use WhatsApp or Live Chat to request an ID. Make sure you're speaking to an official representative." />
            <IconListItem icon={`${BASE}2025/05/icons8-2-64.webp`} title="Provide Basic Information" text="You may need to share your name, mobile number, and preferred username." />
            <IconListItem icon={`${BASE}2025/05/icons8-three-64.webp`} title="Verify Identity" text="For added security, some users may be asked for basic KYC verification (optional depending on the method)." />
            <IconListItem icon={`${BASE}2025/05/icons8-four-64.webp`} title="Receive ID & Start Betting" text="Once verified, your betting ID will be activated, and you can start using it to place bets." />
          </div>
          <h3 className="text-[16px] font-bold text-[#ffc107] pt-[4px]">
            Why You Need a Sky Exchange ID
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0 leading-[1.6]">
            Secure login and transactions
            <br />
            Personalized betting dashboard
            <br />
            Access to bonuses and account history
            <br />
            Full control of deposits and withdrawals
          </p>
          <p className="text-[14px] text-[#dddddd] m-0">
            Getting your Sky Exchange ID is the first step to becoming a part of
            India’s most trusted betting community.
          </p>
          <CtaButton />
        </div>
        <div>
          <Image src={`${BASE}2025/05/Get-SkyExchange-ID-Online.webp`} alt="Get SkyExchange ID Online" width={550} height={367} className="w-full h-auto rounded-[6px] block" />
        </div>
      </section>

      {/* Section 13 & 14: Download Sky Exchange App */}
      <section className="space-y-[24px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
          <div>
            <Image src={`${BASE}2025/05/Download-Sky-Exchange-App.webp`} alt="Download Sky Exchange App" width={550} height={367} className="w-full h-auto rounded-[6px] block" />
          </div>
          <div className="space-y-[12px]">
            <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
              Download Sky Exchange App
            </h2>
            <h3 className="text-[16px] font-bold text-[#ffc107] m-0">
              Bet Anytime, Anywhere with the Sky Exchange Mobile App
            </h3>
            <p className="text-[14px] text-[#dddddd] m-0 leading-[1.65]">
              For seamless and uninterrupted betting, the Sky Exchange app
              offers the best mobile experience. Whether you’re betting on
              cricket, football, or live casino games, the app ensures smooth
              navigation and instant access to all features.
            </p>
            <CtaButton />
          </div>
        </div>

        <div className="text-center space-y-[16px]">
          <h3 className="text-[18px] font-bold text-white">
            Key Features of the Sky Exchange App
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
            {[
              { icon: `${BASE}2025/05/icons8-dragon-100.webp`, title: "User-Friendly Interface", desc: "The app has an intuitive layout that makes it easy to explore betting markets, check odds, and place bets with just a few taps." },
              { icon: `${BASE}2025/05/icons8-live-100-3.webp`, title: "Real-Time Updates", desc: "Get instant score updates, betting odds, and result notifications. Never miss a moment of the action with Sky Exchange’s live tracking features." },
              { icon: `${BASE}2025/05/icons8-bolt-100.webp`, title: "Secure Login & Fast Transactions", desc: "Enjoy one-tap login, secure password options, and fingerprint unlock for faster access. Plus, the app supports quick deposits and withdrawals through UPI, bank transfer, and wallets." },
              { icon: `${BASE}2025/05/horse-racing-1.gif`, title: "Access to Casino & Sports", desc: "Use one app to switch between sports betting, live casino, slot games, and virtual games without any delay.", gif: true },
            ].map((c) => (
              <div key={c.title} className="bg-[#111111] border border-[#262626] rounded-[6px] p-[18px] flex flex-col items-center">
                <Image src={c.icon} alt="" width={88} height={88} unoptimized={c.gif} className="mb-[10px]" />
                <h3 className="text-[16px] font-bold text-white mb-[4px]">{c.title}</h3>
                <p className="text-[13px] text-[#cccccc] m-0">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-left max-w-[700px] mx-auto bg-[#111111] border border-[#262626] rounded-[6px] p-[18px]">
            <h3 className="text-[16px] font-bold text-white mb-[8px]">
              How to Get the App
            </h3>
            <ul className="list-disc pl-[20px] space-y-[4px] text-[14px] text-[#dddddd] m-0">
              <li>Visit the official Sky Exchange website</li>
              <li>Tap on “Download App” and follow the instructions</li>
              <li>Allow “Unknown Sources” in your phone settings</li>
              <li>Install and log in with your Sky Exchange ID</li>
            </ul>
          </div>
          <p className="text-[14px] text-[#dddddd]">
            With 24/7 access, the Sky Exchange app keeps you connected to all
            the betting action — anywhere, anytime.
          </p>
          <CtaButton centered />
        </div>
      </section>

      {/* Section 15: Secured Payment Methods */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        <div className="space-y-[12px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            Sky Exchange Secured Payment Methods
          </h2>
          <h3 className="text-[16px] font-bold text-[#ffc107] m-0">
            Deposit and Withdraw Safely with Trusted Payment Gateways
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0">
            Sky Exchange makes funding your account and withdrawing winnings
            fast, safe, and hassle-free. It supports India’s most popular and
            secure online payment methods to ensure smooth transactions.
          </p>
          <h3 className="text-[16px] font-bold text-white pt-[4px]">
            Payment Options on Sky Exchange
          </h3>
          <div className="space-y-[12px]">
            <IconListItem icon={`${BASE}2025/05/icons8-bhim-upi-100.webp`} title="UPI (Google Pay, PhonePe, Paytm)" text="Fast and widely used across India. Complete your payments directly through UPI apps linked to your bank account." />
            <IconListItem icon={`${BASE}2025/05/icons8-bank-transfer-100.webp`} title="Net Banking" text="Use your internet banking credentials for direct deposits and withdrawals." />
            <IconListItem icon={`${BASE}2025/05/icons8-credit-card-100.webp`} title="Credit/Debit Cards" text="Visa and MasterCard options are available for secure funding of your betting wallet." />
            <IconListItem icon={`${BASE}2025/05/icons8-tron-100.webp`} title="Wallets and Crypto (Optional)" text="For tech-savvy users, wallet payments and selected cryptocurrencies may be accepted depending on the agent." />
            <IconListItem icon={`${BASE}2025/05/icons8-tron-100-1.webp`} title="Instant Bank Transfers" text="Withdraw your winnings instantly into your verified Indian bank account with real-time processing." />
          </div>
          <h3 className="text-[16px] font-bold text-[#ffc107] pt-[4px]">
            Security You Can Trust
          </h3>
          <p className="text-[14px] text-[#dddddd] m-0 leading-[1.6]">
            256-bit SSL encryption to protect your transactions
            <br />
            No hidden fees or charges for standard withdrawals
            <br />
            Customer verification ensures funds are transferred only to
            legitimate accounts
          </p>
          <p className="text-[14px] text-[#dddddd] m-0">
            Sky Exchange combines advanced technology and user trust to ensure
            every payment is processed securely and promptly.
          </p>
          <CtaButton />
        </div>
        <div>
          <Image src={`${BASE}2025/12/Sky-Exchange-Secured-Payment-Methods.webp`} alt="Sky Exchange Secured Payment Methods" width={550} height={367} className="w-full h-auto rounded-[6px] block" />
        </div>
      </section>

      {/* Section 16 & 17: Customer Care */}
      <section className="space-y-[24px]">
        <div className="text-center space-y-[14px]">
          <h2 className="text-[22px] sm:text-[26px] font-bold text-white">
            Sky Exchange Customer Care
          </h2>
          <h3 className="text-[16px] font-bold text-[#ffc107]">
            24x7 Support for All Users
          </h3>
          <p className="text-[14px] text-[#dddddd] max-w-[780px] mx-auto">
            Sky Exchange provides round-the-clock customer service to assist
            users with login issues, betting queries, withdrawals, and more.
          </p>
          <h3 className="text-[17px] font-bold text-white">
            Available Support Channels
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
            {[
              { icon: `${BASE}2025/05/icons8-whatsapp.gif`, title: "WhatsApp Support", desc: "Get instant help through the official Sky Exchange WhatsApp number. Best for ID creation, payment assistance, and quick resolutions." },
              { icon: `${BASE}2025/05/icons8-chat.gif`, title: "Live Chat", desc: "Connect with a support agent in real time directly on the website or app." },
              { icon: `${BASE}2025/05/icons8-call.gif`, title: "Helpline Number", desc: "For urgent queries, dial the Sky Exchange helpline and speak with a trained support specialist." },
              { icon: `${BASE}2025/05/icons8-whatsapp.gif`, title: "Instant Desk (https://walink.ai/sky24)", desc: "Message our verified WhatsApp desk 24/7 for fast onboarding and deposit/withdrawal help." },
            ].map((c) => (
              <div key={c.title} className="bg-[#111111] border border-[#262626] rounded-[6px] p-[16px] flex flex-col items-center">
                <Image src={c.icon} alt="" width={48} height={48} unoptimized className="mb-[8px]" />
                <h3 className="text-[15px] font-bold text-white mb-[4px]">{c.title}</h3>
                <p className="text-[13px] text-[#cccccc] m-0">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
          <div className="space-y-[12px]">
            <h3 className="text-[18px] font-bold text-white">
              What Support Covers
            </h3>
            <ul className="list-disc pl-[20px] space-y-[4px] text-[14px] text-[#dddddd] m-0">
              <li>Login and registration help</li>
              <li>Deposit and withdrawal guidance</li>
              <li>Technical troubleshooting</li>
              <li>Betting rules and ID verification</li>
            </ul>
            <p className="text-[14px] text-[#dddddd] m-0">
              Sky Exchange values your time and experience, ensuring every issue
              is addressed quickly and professionally.
            </p>
            <CtaButton />
          </div>
          <div>
            <Image src={`${BASE}2025/12/Sky-Exchange-Customer-Care.webp`} alt="Sky Exchange Customer Care" width={550} height={367} className="w-full h-auto rounded-[6px] block" />
          </div>
        </div>
      </section>

      {/* Section 18: Recent Posts */}
      <section className="space-y-[16px]">
        <h2 className="text-[22px] sm:text-[26px] font-bold text-white text-center">
          Recent Posts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.title}
              className="bg-[#111111] border border-[#262626] rounded-[6px] overflow-hidden flex flex-col"
            >
              <Image
                src={post.image}
                alt={post.title}
                width={300}
                height={175}
                className="w-full h-[175px] object-cover block"
              />
              <div className="p-[16px] flex flex-col flex-1">
                <h3 className="text-[15px] font-bold text-white mb-[6px]">
                  {post.title}
                </h3>
                <div className="text-[11px] text-[#999999] mb-[8px]">
                  {post.date} &nbsp; No Comments
                </div>
                <p className="text-[13px] text-[#cccccc] flex-1 mb-[12px]">
                  {post.excerpt}
                </p>
                <Link
                  href={`/${post.slug}`}
                  className="text-[#ffc107] font-bold text-[13px] hover:underline no-underline"
                >
                  Read More »
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 19: FAQs – Sky Exchange */}
      <section className="space-y-[12px]">
        <h2 className="text-[22px] sm:text-[26px] font-bold text-white text-center">
          FAQs – Sky Exchange
        </h2>
        <div className="space-y-[8px]">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="border border-[#2b2b2b] rounded-[4px] bg-[#141414]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left px-[14px] py-[11px] font-bold text-[14px] text-white flex items-center justify-between cursor-pointer bg-transparent border-0"
                >
                  <span>{item.q}</span>
                  <span className="text-[#ffc107] font-bold text-[16px]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-[14px] pb-[12px] text-[13px] text-[#dddddd]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 20: SEO Keyword Bar */}
      <section className="pt-[10px] pb-[6px] text-center">
        <p className="text-[12px] text-[#888888] leading-[1.7] m-0">
          Sky Exchange | Sky Exchange Login | Sky Exchange Register | Sky
          Exchange Cricket | Sky Exchange ID | Sky Exchange VIP | Sky Exchange
          App | Sky Exchange Casino | Iska Exchange | Sports Betting | Sky
          Exchange Bonus | SkyExchange | Sky Exchange art | Sky Exchange xyz |
          SkyExchange app | Sky Exchange bet | Sky Exchange VIP | sky exchange
          247 login | sky exchange club | sky exchange win | Sky Exchange Mobile
          Login| SkyExchange biz| Sky Exchange VIP Guide | Sky Exchange Offers
        </p>
      </section>
    </div>
  );
}

