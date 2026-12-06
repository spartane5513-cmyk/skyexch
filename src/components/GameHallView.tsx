"use client";

import React from "react";
import Image from "next/image";
import {
  HERO_BANNER,
  ROW1_CARDS,
  ROW2_CARDS,
  GRID_CARDS,
  GameCardItem,
} from "@/data/gameHallData";
import { openWhatsApp } from "@/utils/whatsapp";
import LandingSections from "./LandingSections";
import Footer from "./Footer";

interface GameHallViewProps {
  onNavigate: (hash: string) => void;
}

export default function GameHallView({ onNavigate }: GameHallViewProps) {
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
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[10px]">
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

        {/* All Exact Sections 2-20 from skyexch.ind.in */}
        <LandingSections />

        {/* Footer */}
        <Footer onNavigate={onNavigate} />
      </div>
    </div>
  );
}
