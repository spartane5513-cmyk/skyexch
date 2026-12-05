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
    <div className="w-full max-w-[97.916666666%] xl:min-w-[1350px] mx-auto px-[16px] pt-[10px] flex items-start gap-[15px]">
      {/* Left Sports Sidebar (245.587px) */}
      <aside className="w-[245.587px] shrink-0 bg-white border border-[#d4d4d4]">
        <div className="bg-black text-white text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0]">
          Sports
        </div>
        {(["cricket", "soccer", "tennis"] as SportType[]).map((sportKey) => (
          <button
            key={sportKey}
            type="button"
            onClick={() =>
              onNavigate(`#/highlight?eventType=${SPORT_META[sportKey].eventType}`)
            }
            className="w-full bg-white text-[#222222] text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left"
          >
            {SPORT_META[sportKey].label}
          </button>
        ))}
      </aside>

      {/* Center Multi Markets Area (transparent background matching skyexch.biz) */}
      <div className="flex-1 min-w-0">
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
