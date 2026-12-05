"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { GAMEHALL_CARDS, PROMO_SLIDES, GameHallCard } from "@/data/gameHallData";
import { openWhatsApp } from "@/utils/whatsapp";
import Footer from "./Footer";

interface GameHallViewProps {
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
}

export default function GameHallView({
  onNavigate,
  onOpenLoginModal,
}: GameHallViewProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleCardClick = (card: GameHallCard) => {
    if (card.isSports) {
      onNavigate("#/highlight?eventType=4");
    } else if (card.isBlog) {
      openWhatsApp("Hello, I want to know more about SkyExchange.");
    } else {
      onOpenLoginModal();
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full px-[8px] sm:px-[12px] lg:px-0 max-w-[1137.43px] lg:w-[74.791666666%] lg:min-w-[960px]">
        {/* Promo Carousel */}
        <div className="relative w-full overflow-hidden mb-[15px] bg-[#1e1e1e] select-none aspect-[1436/268]">
          <div
            className="flex h-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {PROMO_SLIDES.map((slide, idx) => (
              <div key={slide.id} className="w-full h-full shrink-0 relative">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  width={1436}
                  height={268}
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  priority={idx === 0}
                  className="w-full h-full object-cover block"
                />
              </div>
            ))}
          </div>

          {/* Left Chevron */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() =>
              setActiveSlide(
                (prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length
              )
            }
            className="absolute left-[10px] top-1/2 -translate-y-1/2 w-[30px] h-[30px] rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer"
          >
            <svg className="w-[16px] h-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Right Chevron */}
          <button
            type="button"
            aria-label="Next slide"
            onClick={() =>
              setActiveSlide((prev) => (prev + 1) % PROMO_SLIDES.length)
            }
            className="absolute right-[10px] top-1/2 -translate-y-1/2 w-[30px] h-[30px] rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center cursor-pointer"
          >
            <svg className="w-[16px] h-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-[10px] left-1/2 -translate-x-1/2 flex items-center gap-[8px]">
            {PROMO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className="w-[8px] h-[8px] rounded-full cursor-pointer border-0 p-0"
                style={{
                  backgroundColor:
                    idx === activeSlide
                      ? "rgba(255, 255, 255, 0.8)"
                      : "rgba(255, 255, 255, 0.3)",
                }}
              />
            ))}
          </div>
        </div>

        {/* 48-Card Entrance Grid */}
        <div className="entrance-container">
          {GAMEHALL_CARDS.map((card, idx) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(card)}
              className={`entrance-card ${card.colSpan === 2 ? "span-2" : ""}`}
            >
              <Image
                src={card.image}
                alt={card.title || card.id}
                width={card.colSpan === 2 ? 633 : 360}
                height={280}
                sizes={
                  card.colSpan === 2
                    ? "(max-width: 1024px) 100vw, 38vw"
                    : "(max-width: 1024px) 50vw, 19vw"
                }
                priority={idx < 4}
                loading={idx < 4 ? "eager" : "lazy"}
                className="w-full h-full object-cover block"
              />

              {/* Sports Top-Right LIVE Overlay */}
              {card.isSports && (
                <div className="sports-live-overlay">
                  <div className="flex items-center gap-[5px] mb-[6px]">
                    <span className="w-[6px] h-[6px] rounded-full bg-[#ff2b2b] live-pulse-dot inline-block" />
                    <span className="font-bold text-[11px] tracking-wide">
                      LIVE
                    </span>
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex items-center justify-between">
                      <span>Cricket</span>
                      <span className="bg-white text-[#1e1e1e] font-bold text-[10px] px-[5px] py-[0.5px] rounded-[3px] min-w-[20px] text-center">
                        8
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Soccer</span>
                      <span className="bg-white text-[#1e1e1e] font-bold text-[10px] px-[5px] py-[0.5px] rounded-[3px] min-w-[20px] text-center">
                        28
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Tennis</span>
                      <span className="bg-white text-[#1e1e1e] font-bold text-[10px] px-[5px] py-[0.5px] rounded-[3px] min-w-[20px] text-center">
                        2
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Bar */}
              <div className="entrance-bottom">
                <span className="entrance-title">{card.title}</span>
                <span className="entrance-hint">Play Now</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer inside the 74.79% column */}
        <Footer />
      </div>
    </div>
  );
}
