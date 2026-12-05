"use client";

import React, { useState } from "react";
import { MATCHES, SPORT_META, SportType } from "@/data/sportsData";
import OddsTable from "./OddsTable";
import BetSlip, { BetSelection } from "./BetSlip";
import Footer from "./Footer";

interface HighlightViewProps {
  eventType: string;
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
}

export default function HighlightView({
  eventType,
  onNavigate,
  onOpenLoginModal,
}: HighlightViewProps) {
  const sport: SportType =
    eventType === "1" ? "soccer" : eventType === "2" ? "tennis" : "cricket";
  const meta = SPORT_META[sport];

  const [selectedLeague, setSelectedLeague] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"time" | "matched">("time");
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
    return 0;
  });

  return (
    <div className="w-full max-w-[1360px] mx-auto px-[12px] py-[12px] flex items-start gap-[12px]">
      {/* Left Sports Sidebar */}
      <aside className="w-[230.39px] shrink-0 bg-white border border-[#d4d4d4]">
        <div className="bg-black text-white text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0]">
          Sports
        </div>

        <button
          type="button"
          onClick={() => setSelectedLeague("ALL")}
          className="w-full bg-[#f5f5f5] text-[#1e1e1e] text-[12px] h-[25px] px-[10px] flex items-center justify-between border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left"
        >
          <span>All Sports</span>
          <span className="text-[#999999]">›</span>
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

        {meta.leagues.map((league) => (
          <button
            key={league}
            type="button"
            onClick={() =>
              setSelectedLeague((prev) => (prev === league ? "ALL" : league))
            }
            className={`w-full text-[12px] min-h-[25px] py-[4px] px-[10px] flex items-center justify-between border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left ${selectedLeague === league
                ? "bg-[#fff2c2] font-bold text-[#1e1e1e]"
                : "bg-white text-[#1e1e1e]"
              }`}
          >
            <span className="truncate pr-1">{league}</span>
            <span className="text-[#999999] shrink-0">›</span>
          </button>
        ))}
      </aside>

      {/* Center Highlight Banner + Sports Highlights Bar + Events Table + Footer */}
      <div className="flex-1 min-w-0">
        {/* Sport Highlight Banner */}
        <div className="w-full overflow-hidden mb-[8px] bg-[#1e1e1e]">
          <img
            src={meta.bannerUrl}
            alt={`${meta.label} Highlights`}
            referrerPolicy="no-referrer"
            className="w-full h-[140px] object-cover block"
          />
        </div>

        {/* Yellow Sports Highlights Bar */}
        <div className="sports-highlight-bar mb-[6px]">
          <span className="text-[#1e1e1e] text-[12px] font-bold">
            Sports Highlights
          </span>

          <div className="flex items-center gap-[6px]">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "time" | "matched")}
              className="h-[23px] px-[8px] bg-[#fff7dc] border border-[#d69900] rounded-[3px] text-[12px] text-[#1e1e1e] cursor-pointer outline-none"
            >
              <option value="time">View by Time</option>
              <option value="matched">View by Matched</option>
            </select>
          </div>
        </div>

        {/* Events Table */}
        <OddsTable
          title={selectedLeague === "ALL" ? meta.label : selectedLeague}
          matches={filteredMatches}
          onSelectOdds={setSelection}
          onSelectMatch={onOpenLoginModal}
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

