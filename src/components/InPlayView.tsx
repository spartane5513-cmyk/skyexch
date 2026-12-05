"use client";

import React, { useState } from "react";
import { MATCHES, SportType } from "@/data/sportsData";
import OddsTable from "./OddsTable";
import BetSlip, { BetSelection } from "./BetSlip";

interface InPlayViewProps {
  onOpenLoginModal: () => void;
}

export default function InPlayView({ onOpenLoginModal }: InPlayViewProps) {
  const [activeTab, setActiveTab] = useState<"inplay" | "today" | "tomorrow">(
    "inplay"
  );
  const [selection, setSelection] = useState<BetSelection | null>(null);

  const filterBySport = (sport: SportType) =>
    MATCHES.filter((m) => m.sport === sport && m.dayGroup === activeTab);

  return (
    <div className="w-full max-w-[1360px] mx-auto px-[12px] py-[12px] flex items-start gap-[12px]">
      {/* Left Main Market Area */}
      <div className="flex-1 min-w-0">
        {/* Sub-Tabs */}
        <div className="mb-[10px]">
          <div className="inplay-tabs-container">
            <button
              type="button"
              onClick={() => setActiveTab("inplay")}
              className={`inplay-tab ${activeTab === "inplay" ? "selected" : ""}`}
            >
              In-Play
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("today")}
              className={`inplay-tab ${activeTab === "today" ? "selected" : ""}`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tomorrow")}
              className={`inplay-tab ${activeTab === "tomorrow" ? "selected" : ""}`}
            >
              Tomorrow
            </button>
          </div>
        </div>

        {/* Sport Tables */}
        <OddsTable
          title="Cricket"
          matches={filterBySport("cricket")}
          onSelectOdds={setSelection}
          onSelectMatch={onOpenLoginModal}
        />
        <OddsTable
          title="Soccer"
          matches={filterBySport("soccer")}
          onSelectOdds={setSelection}
          onSelectMatch={onOpenLoginModal}
        />
        <OddsTable
          title="Tennis"
          matches={filterBySport("tennis")}
          onSelectOdds={setSelection}
          onSelectMatch={onOpenLoginModal}
        />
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

