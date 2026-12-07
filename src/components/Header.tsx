"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { MATCHES, SPORT_META } from "@/data/sportsData";
import { buildLoginWhatsAppMessage, openWhatsApp } from "@/utils/whatsapp";

interface HeaderProps {
  onNavigate: (hash: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return MATCHES.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.league.toLowerCase().includes(q) ||
        m.sport.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  const handleHeaderLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildLoginWhatsAppMessage({
      username,
      password,
      validationCode: "2452",
    });
    openWhatsApp(msg);
  };

  return (
    <header className="ind-header w-full text-white relative z-30">
      <form
        onSubmit={handleHeaderLogin}
        className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-[10px] lg:gap-[16px]"
      >
        {/* Top Row (Mobile: Logo + Login & Sign up buttons | Desktop: Logo + Search Events) */}
        <div className="flex items-center justify-between lg:justify-start gap-[12px] w-full lg:w-auto">
          <a
            href="#/gameHall"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#/gameHall");
            }}
            className="flex items-center shrink-0"
            title="Sky Exchange"
          >
            <Image
              src="/images/wp-content/uploads/2025/06/Skyexch-logo-PNG.webp"
              alt="SKYEXCH Logo"
              width={160}
              height={80}
              priority
              className="h-[52px] sm:h-[68px] lg:h-[80px] w-auto object-contain"
            />
          </a>

          {/* Mobile/Tablet: Login & Sign up right next to SkyExchange logo */}
          <div className="flex lg:hidden items-center gap-[8px]">
            <button
              type="submit"
              className="h-[34px] px-[14px] rounded-[4px] bg-[#c62828] hover:bg-[#b71c1c] text-white text-[13px] font-bold inline-flex items-center justify-center gap-[5px] cursor-pointer border-0 shrink-0"
            >
              <span>Login</span>
              <span aria-hidden="true">🔒</span>
            </button>

            <button
              type="button"
              onClick={() =>
                openWhatsApp("Hello, I want to Sign Up for a Sky Exchange ID.")
              }
              className="h-[34px] px-[14px] rounded-[4px] bg-[#1f1f1f] border border-[#00ffff] text-[#00ffff] hover:bg-[#2a2a2a] text-[13px] font-bold inline-flex items-center justify-center cursor-pointer shrink-0"
            >
              Sign up
            </button>
          </div>

          {/* Desktop: Search Events next to Logo */}
          <div className="relative hidden lg:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search Events"
              aria-label="Search Events"
              className="w-[260px] h-[30px] px-[10px] rounded-[3px] bg-white text-[#1e1e1e] text-[13px] outline-none border border-[#bbbbbb]"
            />

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 top-[34px] w-[320px] bg-white border border-[#bbbbbb] rounded shadow-lg z-50 max-h-[280px] overflow-y-auto text-[#1e1e1e]">
                {searchResults.length === 0 ? (
                  <div className="px-3 py-2 text-[12px] text-[#666666]">
                    No matching events found.
                  </div>
                ) : (
                  searchResults.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onMouseDown={() => {
                        onNavigate(
                          `#/highlight?eventType=${SPORT_META[ev.sport].eventType}`
                        );
                        setSearchQuery("");
                      }}
                      className="w-full text-left px-3 py-2 border-b border-[#eeeeee] hover:bg-[#fff6d6] flex flex-col cursor-pointer"
                    >
                      <span className="text-[12px] font-bold text-[#2789ce]">
                        {ev.name}
                      </span>
                      <span className="text-[10px] text-[#666666]">
                        {SPORT_META[ev.sport].label} • {ev.league} •{" "}
                        {ev.isInPlay ? "In-Play" : ev.timeText}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Desktop-only Login Fields (+ Desktop Login & Sign up buttons) */}
        <div className="hidden lg:flex items-center gap-[6px] w-auto justify-end">
          <span
            className="hidden sm:inline-flex items-center text-[15px] mr-[2px]"
            aria-hidden="true"
          >
            👤
          </span>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            aria-label="Username"
            className="h-[30px] px-[8px] rounded-[3px] bg-white text-[#1e1e1e] text-[13px] outline-none flex-1 min-w-[95px] sm:flex-initial sm:w-[120px]"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            aria-label="Password"
            className="h-[30px] px-[8px] rounded-[3px] bg-white text-[#1e1e1e] text-[13px] outline-none flex-1 min-w-[95px] sm:flex-initial sm:w-[120px]"
          />

          <input
            type="text"
            readOnly
            value="2452"
            aria-label="Validation code"
            className="h-[30px] w-[58px] px-[6px] rounded-[3px] bg-white text-[#1e1e1e] text-[13px] font-bold text-center outline-none shrink-0"
          />

          <button
            type="submit"
            className="hidden lg:inline-flex h-[30px] px-[12px] rounded-[3px] bg-[#c62828] hover:bg-[#b71c1c] text-white text-[13px] font-bold items-center justify-center gap-[4px] cursor-pointer border-0 shrink-0"
          >
            <span>Login</span>
            <span aria-hidden="true">🔒</span>
          </button>

          <button
            type="button"
            onClick={() =>
              openWhatsApp("Hello, I want to Sign Up for a Sky Exchange ID.")
            }
            className="hidden lg:inline-flex h-[30px] px-[10px] rounded-[3px] bg-transparent text-[#00ffff] hover:underline text-[13px] font-bold items-center justify-center cursor-pointer border-0 shrink-0"
          >
            Sign up
          </button>
        </div>
      </form>
    </header>
  );
}
