"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MATCHES, MatchEvent, SPORT_META, SportType } from "@/data/sportsData";
import OddsTable from "./OddsTable";
import BetSlip, { BetSelection } from "./BetSlip";
import Footer from "./Footer";

interface HighlightViewProps {
  eventType: string;
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
  onOpenMatch: (match: MatchEvent) => void;
  pinnedIds: string[];
  onTogglePin: (matchId: string) => void;
}

export default function HighlightView({
  eventType,
  onNavigate,
  onOpenLoginModal,
  onOpenMatch,
  pinnedIds,
  onTogglePin,
}: HighlightViewProps) {
  const sport: SportType =
    eventType === "1" ? "soccer" : eventType === "2" ? "tennis" : "cricket";
  const meta = SPORT_META[sport];

  const [selectedLeague, setSelectedLeague] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"competition" | "time" | "matched">(
    "time"
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selection, setSelection] = useState<BetSelection | null>(null);

  const filteredMatches = MATCHES.filter((m) => {
    if (m.sport !== sport) return false;
    if (selectedLeague !== "ALL" && m.league !== selectedLeague) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "matched") {
      const numA = parseFloat(a.matched.replace(/[^0-9.]/g, "")) || 0;
      const numB = parseFloat(b.matched.replace(/[^0-9.]/g, "")) || 0;
      return numB - numA;
    }
    if (sortBy === "competition") {
      return a.league.localeCompare(b.league);
    }
    return 0;
  });

  const sortLabel =
    sortBy === "competition"
      ? "Competition"
      : sortBy === "matched"
      ? "Matched"
      : "Time";

  return (
    <div className="w-full max-w-[1504px] mx-auto px-[8px] sm:px-[16px] pt-[10px] flex flex-col lg:flex-row items-start gap-[15px]">
      {/* Left Sports Sidebar (245.587px on desktop, compact horizontal strip on mobile) */}
      <aside className="w-full lg:w-[245.587px] shrink-0 bg-white border border-[#d4d4d4]">
        <div className="bg-black text-white text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0]">
          Sports
        </div>

        <button
          type="button"
          onClick={() => setSelectedLeague("ALL")}
          className="w-full bg-white text-[#222222] text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left"
        >
          All Sports
        </button>

        <div className="bg-black text-white text-[12px] h-[25px] px-[10px] flex items-center justify-between border-b border-[#eee1c0]">
          <span>{meta.label}</span>
          <div className="flex items-center gap-[6px] text-[10px]">
            {(["cricket", "soccer", "tennis"] as SportType[])
              .filter((k) => k !== sport)
              .map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setSelectedLeague("ALL");
                    onNavigate(`#/highlight?eventType=${SPORT_META[k].eventType}`);
                  }}
                  className="text-[#ffd466] hover:underline bg-transparent border-0 cursor-pointer p-0"
                >
                  {SPORT_META[k].label}
                </button>
              ))}
          </div>
        </div>

        <div className="bg-[#dddcd6] text-[#1e1e1e] text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0]">
          Common
        </div>

        <div className="flex lg:flex-col overflow-x-auto no-scrollbar">
          {meta.leagues.map((league) => (
            <button
              key={league}
              type="button"
              onClick={() =>
                setSelectedLeague((prev) => (prev === league ? "ALL" : league))
              }
              className={`shrink-0 lg:w-full text-[12px] min-h-[25px] py-[4px] px-[10px] flex items-center border-r lg:border-r-0 lg:border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left ${
                selectedLeague === league
                  ? "bg-[#fff2c2] font-bold text-[#1e1e1e]"
                  : "bg-white text-[#222222]"
              }`}
            >
              <span className="truncate">{league}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Center Highlight Banner + Sports Highlights Bar + Events Table + Footer */}
      <div className="w-full lg:flex-1 min-w-0">
        {/* Sport Highlight Banner (~203.6px height on desktop) */}
        <div className="w-full overflow-hidden mb-[8px] bg-[#1e1e1e] h-[120px] sm:h-[170px] lg:h-[203.625px]">
          <Image
            src={meta.bannerUrl}
            alt="highlight-image"
            width={823}
            height={204}
            sizes="(max-width: 1024px) 100vw, 55vw"
            priority
            className="w-full h-full object-cover block"
          />
        </div>

        {/* Yellow Sports Highlights Bar */}
        <div
          className="h-[31px] pl-[10px] pr-[5px] flex items-center justify-between mb-[6px]"
          style={{ backgroundColor: "rgb(255, 184, 12)", color: "rgb(30, 30, 30)" }}
        >
          <span className="text-[#1e1e1e] text-[12px] font-bold">
            Sports Highlights
          </span>

          <div className="flex items-center relative">
            <span className="text-[12px] font-normal mr-[13px] text-[#1e1e1e]">
              View by
            </span>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="w-[108px] h-[25px] px-[9px] flex items-center justify-between text-[12px] text-[#1e1e1e] cursor-pointer"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                border: "0.8px solid rgba(0, 0, 0, 0.4)",
                borderRadius: "4px",
                boxShadow: "rgba(255, 255, 255, 0.5) 0px 1px 0px 0px inset",
              }}
            >
              <span>{sortLabel}</span>
              <span className="text-[8px]">▼</span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-[27px] w-[108px] bg-white border border-[#999999] rounded-[3px] shadow-md z-30 py-[2px] text-[12px]">
                {(
                  [
                    { key: "competition", label: "Competition" },
                    { key: "time", label: "Time" },
                    { key: "matched", label: "Matched" },
                  ] as const
                ).map((opt) => (
                  <p
                    key={opt.key}
                    onClick={() => {
                      setSortBy(opt.key);
                      setDropdownOpen(false);
                    }}
                    className={`m-0 px-[9px] py-[4px] cursor-pointer hover:bg-[#fff6d6] ${
                      sortBy === opt.key ? "font-bold bg-[#ffefc2]" : ""
                    }`}
                  >
                    {opt.label}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Events Table */}
        <OddsTable
          title={selectedLeague === "ALL" ? meta.label : selectedLeague}
          matches={filteredMatches}
          onSelectOdds={setSelection}
          onSelectMatch={onOpenMatch}
          pinnedIds={pinnedIds}
          onTogglePin={onTogglePin}
        />

        <Footer />
      </div>

      {/* Right Bet Slip */}
      <BetSlip
        selection={selection}
        onClear={() => setSelection(null)}
        onPlaceBet={onOpenLoginModal}
      />
    </div>
  );
}
