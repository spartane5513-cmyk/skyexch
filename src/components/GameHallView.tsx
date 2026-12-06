"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  HERO_BANNER,
  ROW1_CARDS,
  ROW2_CARDS,
  GRID_CARDS,
  FAQ_ITEMS,
  GameCardItem,
} from "@/data/gameHallData";
import { openWhatsApp } from "@/utils/whatsapp";
import Footer from "./Footer";

interface GameHallViewProps {
  onNavigate: (hash: string) => void;
}

export default function GameHallView({ onNavigate }: GameHallViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCardAction = (card: GameCardItem) => {
    openWhatsApp(`Hello, I want to play ${card.title} on Sky Exchange.`);
  };

  return (
    <div className="w-full bg-black text-white">
      <div className="w-full max-w-[1480px] mx-auto px-[8px] sm:px-[16px] pt-[8px]">
        {/* Static Hero Banner */}
        <a
          href="#whatsapp"
          onClick={(e) => {
            e.preventDefault();
            openWhatsApp("Hello, I want to get my Sky Exchange Online Betting ID.");
          }}
          className="block w-full overflow-hidden rounded-[4px] mb-[12px]"
        >
          <Image
            src={HERO_BANNER.image}
            alt={HERO_BANNER.alt}
            width={1500}
            height={400}
            sizes="100vw"
            priority
            className="w-full h-auto object-cover block"
          />
        </a>

        {/* Main H1 */}
        <h1 className="text-[20px] sm:text-[26px] font-bold text-white text-center mb-[14px]">
          Sky Exchange – India’s Online Betting ID Exchange Platform
        </h1>

        {/* Row 1: 2-Column Wide Cards (Sports + Virtual Game) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[10px] mb-[10px]">
          {ROW1_CARDS.map((card) => (
            <div
              key={card.id}
              onClick={() =>
                card.isSports
                  ? onNavigate("#/highlight?eventType=4")
                  : handleCardAction(card)
              }
              className="ind-card aspect-[730/280]"
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={card.width}
                height={card.height}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="w-full h-full object-cover block"
              />

              {/* Sports Top-Right LIVE Overlay */}
              {card.isSports && (
                <div className="absolute top-[8px] right-[8px] bg-black/80 border border-[#333333] rounded-[4px] px-[10px] py-[6px] text-[11px] min-w-[130px]">
                  <div className="flex items-center gap-[5px] mb-[4px] font-bold text-white">
                    <span className="w-[7px] h-[7px] rounded-full bg-[#ff2b2b] live-pulse-dot inline-block" />
                    <span>LIVE</span>
                  </div>
                  {[
                    { name: "Cricket", count: 8 },
                    { name: "Soccer", count: 28 },
                    { name: "Tennis", count: 2 },
                    { name: "E-Soccer", count: 14 },
                    { name: "Basketball", count: 6 },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-[10px] py-[1px]"
                    >
                      <span className="text-white">{row.name}</span>
                      <span className="bg-white text-black font-bold text-[10px] px-[5px] rounded-[2px] min-w-[20px] text-center">
                        {row.count}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="ind-card-bar">
                <span className="text-[15px] sm:text-[17px] font-bold text-white">
                  {card.title}
                </span>
                {card.showPlayNow && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardAction(card);
                    }}
                    className={
                      card.isSports
                        ? "ind-play-btn-clipped cursor-pointer border-0"
                        : "ind-play-btn cursor-pointer border-0"
                    }
                  >
                    Play Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: 25% + 25% + 50% (EVO, EZUGI, SLOTS) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[10px] mb-[10px]">
          {ROW2_CARDS.map((card) => {
            const isWide = card.id === "slots";
            return (
              <div
                key={card.id}
                onClick={() => handleCardAction(card)}
                className={`ind-card ${
                  isWide
                    ? "col-span-2 aspect-[730/280]"
                    : "col-span-1 aspect-[360/280]"
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes={
                    isWide
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 50vw, 25vw"
                  }
                  priority
                  className="w-full h-full object-cover block"
                />
                <div className="ind-card-bar">
                  <span className="text-[14px] sm:text-[16px] font-bold text-white truncate pr-2">
                    {card.title}
                  </span>
                  <span className="ind-play-btn">Play Now</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rows 3-5: 4-Column Grid (12 Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[10px] mb-[28px]">
          {GRID_CARDS.map((card, idx) => (
            <div
              key={card.id}
              onClick={() => handleCardAction(card)}
              className="ind-card aspect-[360/280]"
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={card.width}
                height={card.height}
                sizes="(max-width: 1024px) 50vw, 25vw"
                loading={idx < 4 ? "eager" : "lazy"}
                className="w-full h-full object-cover block"
              />
              <div className="ind-card-bar">
                <span className="text-[13px] sm:text-[16px] font-bold text-white truncate pr-2">
                  {card.title}
                </span>
                <span className="ind-play-btn text-[12px] sm:text-[13px] px-[10px] sm:px-[16px]">
                  Play Now
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Platform Info & SEO Sections */}
        <section className="max-w-[1100px] mx-auto space-y-[18px] text-[#dddddd] text-[14px] leading-[1.65] pb-[24px]">
          <div className="bg-[#111111] border border-[#262626] rounded-[8px] p-[20px]">
            <h2 className="text-[19px] font-bold text-[#ffc107] mb-[8px]">
              Trusted Sports and Online Casino Betting ID
            </h2>
            <p className="m-0">
              Sky Exchange is India’s premier online sports betting and live
              casino exchange platform. Get your verified Skyexch ID instantly
              and enjoy live Cricket, Soccer, Tennis, Virtual Cricket, E-Soccer,
              Basketball, and 24/7 Live Casino tables with instant deposits and
              withdrawals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
            <div className="bg-[#111111] border border-[#262626] rounded-[8px] p-[18px]">
              <h3 className="text-[16px] font-bold text-[#ffc107] mb-[6px]">
                Sports Betting & Live Exchange
              </h3>
              <p className="m-0 text-[13px] text-[#cccccc]">
                Experience real-time Back and Lay markets on IPL, T20 World Cup,
                International Cricket, Premier League Soccer, ATP/WTA Tennis,
                and Virtual Sports with competitive odds and zero hassle.
              </p>
            </div>
            <div className="bg-[#111111] border border-[#262626] rounded-[8px] p-[18px]">
              <h3 className="text-[16px] font-bold text-[#ffc107] mb-[6px]">
                Live Casino & Instant Payouts
              </h3>
              <p className="m-0 text-[13px] text-[#cccccc]">
                Play Evolution, Ezugi, Spribe Aviator, Teen Patti, Andar Bahar,
                7 Up Down, Roulette, and Blackjack with 24/7 WhatsApp support
                and instant UPI/IMPS withdrawals.
              </p>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="bg-[#111111] border border-[#262626] rounded-[8px] p-[20px]">
            <h2 className="text-[19px] font-bold text-[#ffc107] mb-[12px]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-[8px]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="border border-[#2b2b2b] rounded-[4px] bg-[#181818]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left px-[14px] py-[10px] font-bold text-[14px] text-white flex items-center justify-between cursor-pointer bg-transparent border-0"
                    >
                      <span>{item.q}</span>
                      <span className="text-[#ffc107]">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-[14px] pb-[12px] text-[13px] text-[#cccccc]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer onNavigate={onNavigate} />
      </div>
    </div>
  );
}
