"use client";

import React, { useState } from "react";
import { SPORT_META, SportType } from "@/data/sportsData";
import BetSlip, { BetSelection } from "./BetSlip";

interface MultiMarketViewProps {
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
}

export default function MultiMarketView({
  onNavigate,
  onOpenLoginModal,
}: MultiMarketViewProps) {
  const [selection, setSelection] = useState<BetSelection | null>(null);

  return (
    <div className="w-full max-w-[1360px] mx-auto px-[12px] py-[12px] flex items-start gap-[12px]">
      {/* Left Sports Sidebar */}
      <aside className="w-[230.39px] shrink-0 bg-white border border-[#d4d4d4]">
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
            className="w-full bg-white text-[#1e1e1e] text-[12px] h-[25px] px-[10px] flex items-center justify-between border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left"
          >
            <span>{SPORT_META[sportKey].label}</span>
            <span className="text-[#999999]">›</span>
          </button>
        ))}
      </aside>

      {/* Center Multi Markets Panel */}
      <div className="flex-1 min-w-0 bg-white border border-[#d4d4d4] min-h-[300px]">
        <div className="in-play-table-label font-bold">Multi Markets</div>
        <div className="p-[24px] text-center text-[13px] text-[#666666]">
          There are currently no followed multi markets.
        </div>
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

