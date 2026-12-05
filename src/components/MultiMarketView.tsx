"use client";

import React, { useState } from "react";
import { MATCHES, MatchEvent, SPORT_META, SportType } from "@/data/sportsData";
import OddsTable from "./OddsTable";
import BetSlip, { BetSelection } from "./BetSlip";
import Footer from "./Footer";

interface MultiMarketViewProps {
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
  onOpenMatch: (match: MatchEvent) => void;
  pinnedIds: string[];
  onTogglePin: (matchId: string) => void;
}

export default function MultiMarketView({
  onNavigate,
  onOpenLoginModal,
  onOpenMatch,
  pinnedIds,
  onTogglePin,
}: MultiMarketViewProps) {
  const [selection, setSelection] = useState<BetSelection | null>(null);
  const pinnedMatches = MATCHES.filter((m) => pinnedIds.includes(m.id));

  return (
    <div className="w-full max-w-[1504px] mx-auto px-[8px] sm:px-[16px] pt-[10px] flex flex-col lg:flex-row items-start gap-[15px]">
      {/* Left Sports Sidebar (245.587px on desktop) */}
      <aside className="w-full lg:w-[245.587px] shrink-0 bg-white border border-[#d4d4d4]">
        <div className="bg-black text-white text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0]">
          Sports
        </div>
        <div className="flex lg:flex-col overflow-x-auto no-scrollbar">
          {(["cricket", "soccer", "tennis"] as SportType[]).map((sportKey) => (
            <button
              key={sportKey}
              type="button"
              onClick={() =>
                onNavigate(`#/highlight?eventType=${SPORT_META[sportKey].eventType}`)
              }
              className="flex-1 lg:w-full bg-white text-[#222222] text-[12px] h-[28px] lg:h-[25px] px-[10px] flex items-center justify-center lg:justify-start border-r lg:border-r-0 lg:border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left whitespace-nowrap"
            >
              {SPORT_META[sportKey].label}
            </button>
          ))}
        </div>
      </aside>

      {/* Center Multi Markets Area (transparent background matching skyexch.biz) */}
      <div className="w-full lg:flex-1 min-w-0">
        <div className="text-[13px] font-bold py-[5px] leading-[15.6px] text-[#1e1e1e]">
          Multi Markets
        </div>

        {pinnedMatches.length === 0 ? (
          <div className="text-[12px] font-normal leading-[14.4px] text-[#1e1e1e] pb-[20px]">
            There are currently no followed multi markets.
          </div>
        ) : (
          <OddsTable
            title="Followed Multi Markets"
            matches={pinnedMatches}
            onSelectOdds={setSelection}
            onSelectMatch={onOpenMatch}
            pinnedIds={pinnedIds}
            onTogglePin={onTogglePin}
          />
        )}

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
