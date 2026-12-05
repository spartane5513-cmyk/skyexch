"use client";

import React, { useState } from "react";
import { MATCHES, MatchEvent, SPORT_META, SportType } from "@/data/sportsData";
import OddsTable from "./OddsTable";
import BetSlip, { BetSelection } from "./BetSlip";
import Footer from "./Footer";

interface InPlayViewProps {
  onOpenLoginModal: () => void;
  onOpenMatch: (match: MatchEvent) => void;
  pinnedIds: string[];
  onTogglePin: (matchId: string) => void;
}

export default function InPlayView({
  onOpenLoginModal,
  onOpenMatch,
  pinnedIds,
  onTogglePin,
}: InPlayViewProps) {
  const [activeTab, setActiveTab] = useState<"inplay" | "today" | "tomorrow">(
    "inplay"
  );
  const [selectedSports, setSelectedSports] = useState<SportType[]>([
    "cricket",
    "soccer",
    "tennis",
  ]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [draftSports, setDraftSports] = useState<SportType[]>([
    "cricket",
    "soccer",
    "tennis",
  ]);
  const [selection, setSelection] = useState<BetSelection | null>(null);

  const filterBySport = (sport: SportType) =>
    MATCHES.filter((m) => m.sport === sport && m.dayGroup === activeTab);

  const flatMatches = MATCHES.filter(
    (m) => m.dayGroup === activeTab && selectedSports.includes(m.sport)
  );

  const toggleDraftSport = (sport: SportType) => {
    setDraftSports((prev) =>
      prev.includes(sport) ? prev.filter((s) => s !== sport) : [...prev, sport]
    );
  };

  return (
    <div className="w-full max-w-[1504px] mx-auto px-[8px] sm:px-[16px] pt-[10px] flex flex-col lg:flex-row items-start gap-[15px]">
      {/* Left Main Market Area */}
      <div className="w-full lg:flex-1 min-w-0">
        {/* Sub-Tabs */}
        <div className="mb-[10px]">
          <div className="inplay-tabs-container w-full sm:w-[40%] sm:min-w-[320px] sm:max-w-[434px]">
            <button
              type="button"
              onClick={() => setActiveTab("inplay")}
              className={`inplay-tab flex-1 ${
                activeTab === "inplay" ? "selected" : ""
              }`}
            >
              In-Play
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("today")}
              className={`inplay-tab flex-1 ${
                activeTab === "today" ? "selected" : ""
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tomorrow")}
              className={`inplay-tab flex-1 ${
                activeTab === "tomorrow" ? "selected" : ""
              }`}
            >
              Tomorrow
            </button>
          </div>
        </div>

        {/* In-Play Tab: Grouped Odds Tables */}
        {activeTab === "inplay" && (
          <>
            <OddsTable
              title="Cricket"
              matches={filterBySport("cricket")}
              onSelectOdds={setSelection}
              onSelectMatch={onOpenMatch}
              pinnedIds={pinnedIds}
              onTogglePin={onTogglePin}
            />
            <OddsTable
              title="Soccer"
              matches={filterBySport("soccer")}
              onSelectOdds={setSelection}
              onSelectMatch={onOpenMatch}
              pinnedIds={pinnedIds}
              onTogglePin={onTogglePin}
            />
            <OddsTable
              title="Tennis"
              matches={filterBySport("tennis")}
              onSelectOdds={setSelection}
              onSelectMatch={onOpenMatch}
              pinnedIds={pinnedIds}
              onTogglePin={onTogglePin}
            />
          </>
        )}

        {/* Today / Tomorrow Tabs: Sport Filters Bar + Flat Match List */}
        {(activeTab === "today" || activeTab === "tomorrow") && (
          <div className="mb-[12px]">
            {/* Sport Filters Bar */}
            <div className="bg-[#e0e6e6] h-[45px] px-[10px] pr-[20px] flex items-center justify-between text-[12px] mb-[6px] relative">
              <div className="flex items-center gap-[14px]">
                <span className="font-bold text-[#1e1e1e]">Sport Filters:</span>
                {(["cricket", "soccer", "tennis"] as SportType[]).map((sp) => {
                  const active = selectedSports.includes(sp);
                  return (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSelectedSports([sp])}
                      className={`bg-transparent border-0 p-0 cursor-pointer hover:underline ${
                        active ? "font-bold text-[#2789ce]" : "text-[#555555]"
                      }`}
                    >
                      {SPORT_META[sp].label}
                    </button>
                  );
                })}
                {selectedSports.length < 3 && (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSports(["cricket", "soccer", "tennis"])
                    }
                    className="bg-transparent border-0 p-0 cursor-pointer text-[#666666] hover:underline text-[11px]"
                  >
                    (All)
                  </button>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setDraftSports(selectedSports);
                    setFilterOpen((o) => !o);
                  }}
                  className="bg-white border border-[#bbbbbb] rounded-[3px] px-[10px] h-[24px] text-[12px] text-[#1e1e1e] cursor-pointer hover:bg-[#f5f5f5]"
                >
                  Filter
                </button>

                {filterOpen && (
                  <div className="absolute right-0 top-[28px] w-[170px] bg-white border border-[#bbbbbb] rounded shadow-md p-[10px] z-30 text-[12px]">
                    <label className="flex items-center gap-[6px] mb-[6px] cursor-pointer font-bold">
                      <input
                        type="checkbox"
                        checked={draftSports.length === 3}
                        onChange={(e) =>
                          setDraftSports(
                            e.target.checked
                              ? ["cricket", "soccer", "tennis"]
                              : []
                          )
                        }
                      />
                      <span>All</span>
                    </label>
                    {(["cricket", "soccer", "tennis"] as SportType[]).map((sp) => (
                      <label
                        key={sp}
                        className="flex items-center gap-[6px] mb-[5px] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={draftSports.includes(sp)}
                          onChange={() => toggleDraftSport(sp)}
                        />
                        <span>{SPORT_META[sp].label}</span>
                      </label>
                    ))}
                    <div className="flex gap-[6px] mt-[8px]">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSports(
                            draftSports.length > 0
                              ? draftSports
                              : ["cricket", "soccer", "tennis"]
                          );
                          setFilterOpen(false);
                        }}
                        className="flex-1 bg-[#ffb80c] text-[#1e1e1e] font-bold py-[3px] rounded-[2px] border border-[#d69900] cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setFilterOpen(false)}
                        className="flex-1 bg-[#eeeeee] text-[#1e1e1e] py-[3px] rounded-[2px] border border-[#cccccc] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Flat List of Today / Tomorrow Matches */}
            <div className="bg-white border border-[#d4d4d4]">
              {flatMatches.length === 0 ? (
                <div className="p-[16px] text-center text-[12px] text-[#666666]">
                  No events found for the selected filter.
                </div>
              ) : (
                flatMatches.map((m) => (
                  <div
                    key={m.id}
                    className="px-[10px] py-[8px] border-b border-[#e5e5e5] hover:bg-[#f9f9f9] flex flex-wrap items-center gap-x-[8px] gap-y-[2px] text-[12px]"
                  >
                    <span className="text-[#555555] sm:w-[110px] shrink-0">
                      {m.timeText}
                    </span>
                    <span className="text-[#1e1e1e] font-bold">
                      {SPORT_META[m.sport].label}
                    </span>
                    <span className="text-[#999999] text-[10px]">▶</span>
                    <span className="text-[#555555]">{m.league}</span>
                    <span className="text-[#999999] text-[10px]">▶</span>
                    <a
                      href={`#/fullMarket/${m.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenMatch(m);
                      }}
                      className="text-[#2789ce] font-bold hover:underline"
                    >
                      {m.name}
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>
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
