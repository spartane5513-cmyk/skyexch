"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { MATCHES, SPORT_META } from "@/data/sportsData";
import { buildLoginWhatsAppMessage, openWhatsApp } from "@/utils/whatsapp";

interface HeaderProps {
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
}

export default function Header({ onNavigate, onOpenLoginModal }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [validation, setValidation] = useState("");
  const [captchaCode, setCaptchaCode] = useState("4829");
  const [loginMessage, setLoginMessage] = useState<string | null>(null);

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

  const refreshCaptcha = () => {
    const next = Math.floor(1000 + Math.random() * 9000).toString();
    setCaptchaCode(next);
  };

  const handleHeaderLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildLoginWhatsAppMessage({
      username,
      password,
      validationCode: validation,
    });
    openWhatsApp(msg);
  };

  return (
    <header className="sky-header w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-[8px] lg:gap-0 relative z-30">
      {/* Left: Logo + Search Events */}
      <div className="flex items-center w-full lg:w-auto">
        <a
          href="#/gameHall"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("#/gameHall");
          }}
          className="flex items-center mr-[10px] sm:mr-[15px] shrink-0"
          title="SkyExchange"
        >
          <Image
            src="https://www.skyexch.biz/source/labels/skyexchange/desktop/images/logo.png"
            alt="SKYEXCH"
            width={56}
            height={54}
            priority
            className="w-[42px] h-[40px] sm:w-[56px] sm:h-[54px] object-contain"
          />
        </a>

        <div className="relative flex-1 sm:flex-initial">
          <svg
            className="w-[14px] h-[14px] text-[#666666] absolute left-[7px] top-1/2 -translate-y-1/2 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
            placeholder="Search Events"
            aria-label="Search Events"
            className="sky-search-input w-full sm:w-[280px]"
          />

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 top-[28px] w-full sm:w-[320px] bg-white border border-[#bbbbbb] rounded shadow-lg z-50 max-h-[280px] overflow-y-auto">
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
                      onNavigate(`#/highlight?eventType=${SPORT_META[ev.sport].eventType}`);
                      setSearchQuery("");
                    }}
                    className="w-full text-left px-3 py-2 border-b border-[#eeeeee] hover:bg-[#fff6d6] flex flex-col cursor-pointer"
                  >
                    <span className="text-[12px] font-bold text-[#2789ce]">{ev.name}</span>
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

      {/* Right: Login Form + Sign up */}
      <form
        onSubmit={handleHeaderLogin}
        className="flex flex-wrap items-center gap-[6px] w-full lg:w-auto lg:justify-end"
      >
        <div className="hidden sm:flex items-center mr-[2px] text-[#ffb80c]">
          <svg className="w-[16px] h-[16px]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
        </div>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          aria-label="Username"
          className="sky-login-input flex-1 min-w-[95px] sm:flex-initial sm:w-[116px]"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          aria-label="Password"
          className="sky-login-input flex-1 min-w-[95px] sm:flex-initial sm:w-[116px]"
        />

        <div className="relative flex items-center flex-1 min-w-[95px] sm:flex-initial">
          <input
            type="text"
            value={validation}
            onChange={(e) => setValidation(e.target.value)}
            placeholder="Validation"
            aria-label="Validation code"
            maxLength={4}
            className="sky-login-input w-full sm:w-[108px] pr-[50px]"
          />
          <button
            type="button"
            onClick={refreshCaptcha}
            title="Click to refresh verify code"
            aria-label="Refresh verification code"
            className="absolute right-[2px] top-1/2 -translate-y-1/2 bg-[#eeeeee] border border-[#cccccc] px-[6px] h-[21px] text-[12px] font-bold italic tracking-wider text-[#1e1e1e] rounded-[2px] flex items-center justify-center cursor-pointer select-none"
          >
            {captchaCode}
          </button>
        </div>

        <button
          type="submit"
          className="sky-btn-login flex items-center justify-center gap-1 shrink-0"
        >
          <span>Login</span>
          <svg className="w-[12px] h-[12px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => openWhatsApp("Hello, I want to Sign Up on SkyExchange.")}
          className="sky-btn-signup flex items-center justify-center shrink-0"
        >
          Sign up
        </button>

        {loginMessage && (
          <div className="absolute right-[20px] top-[66px] bg-[#1e1e1e] text-[#ffb80c] text-[11px] px-3 py-1 rounded shadow-md border border-[#ffb80c]">
            {loginMessage}
          </div>
        )}
      </form>
    </header>
  );
}

