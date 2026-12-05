"use client";

import React, { useState } from "react";
import { MATCHES, MatchEvent, SPORT_META } from "@/data/sportsData";
import BetSlip, { BetSelection } from "./BetSlip";
import Footer from "./Footer";

interface MatchDetailViewProps {
  matchId: string;
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
}

const FANCY_FILTERS = [
  "All",
  "Fancy",
  "Ball by Ball",
  "Khadda",
  "Lottery",
  "Odd/Even",
];

export default function MatchDetailView({
  matchId,
  onNavigate,
  onOpenLoginModal,
}: MatchDetailViewProps) {
  const match: MatchEvent =
    MATCHES.find((m) => m.id === matchId) || MATCHES[0];
  const meta = SPORT_META[match.sport];

  const [selection, setSelection] = useState<BetSelection | null>(null);
  const [fancyTab, setFancyTab] = useState<"fancy" | "premium">("fancy");
  const [fancyFilter, setFancyFilter] = useState("All");

  const runners = match.name.includes(" vs ")
    ? match.name.split(" vs ")
    : match.name.includes(" v ")
    ? match.name.split(" v ")
    : [match.name, "Opponent"];

  const teamA = runners[0].replace(/\s*\(\d+\)\s*\d+\s*-\s*\d+.*/, "").trim();
  const teamB = (runners[1] || "Draw").replace(/\s*\(\d+\)\s*\d+\s*-\s*\d+.*/, "").trim();

  const b1 = parseFloat(match.odds[0]?.back || "1.82");
  const l1 = parseFloat(match.odds[0]?.lay || "1.88");
  const b2 = parseFloat(match.odds[2]?.back || "2.12");
  const l2 = parseFloat(match.odds[2]?.lay || "2.22");

  const fancyRows = [
    { id: "f1", name: "6 Over Runs", category: "Fancy", no: "46", noSize: "100", yes: "48", yesSize: "100", min: "100", max: "25000" },
    { id: "f2", name: "10 Over Runs", category: "Fancy", no: "79", noSize: "100", yes: "81", yesSize: "100", min: "100", max: "25000" },
    { id: "f3", name: "1st Wicket Partnership", category: "Ball by Ball", no: "32", noSize: "105", yes: "34", yesSize: "95", min: "100", max: "15000" },
    { id: "f4", name: "Total Match Sixes", category: "Odd/Even", no: "12", noSize: "100", yes: "13", yesSize: "100", min: "100", max: "10000" },
  ].filter((r) => fancyFilter === "All" || r.category === fancyFilter);

  return (
    <div className="w-full max-w-[1504px] mx-auto px-[8px] sm:px-[16px] pt-[10px] flex flex-col lg:flex-row items-start gap-[15px]">
      {/* Left Breadcrumb Sidebar */}
      <aside className="hidden lg:block w-[245.587px] shrink-0 bg-white border border-[#d4d4d4]">
        <div className="bg-black text-white text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0]">
          Sports
        </div>
        <button
          type="button"
          onClick={() => onNavigate("#/inPlay")}
          className="w-full bg-white text-[#222222] text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0] hover:bg-[#fff6d6] cursor-pointer text-left"
        >
          All Sports
        </button>
        <button
          type="button"
          onClick={() => onNavigate(`#/highlight?eventType=${meta.eventType}`)}
          className="w-full bg-black text-white text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0] cursor-pointer text-left"
        >
          {meta.label}
        </button>
        <div className="bg-[#f5f5f5] text-[#222222] text-[12px] min-h-[25px] py-[4px] px-[10px] flex items-center border-b border-[#eee1c0] font-bold">
          {match.league}
        </div>
        <div className="bg-[#fff2c2] text-[#1e1e1e] text-[12px] min-h-[25px] py-[4px] px-[10px] flex items-center border-b border-[#eee1c0] font-bold">
          {match.name}
        </div>
        <div className="bg-white text-[#2789ce] text-[12px] h-[25px] px-[10px] flex items-center border-b border-[#eee1c0] font-bold">
          Match Odds
        </div>
      </aside>

      {/* Center Market Detail */}
      <div className="w-full lg:flex-1 min-w-0">
        {/* Live Scoreboard Banner */}
        {match.isInPlay && (
          <div className="w-full bg-gradient-to-r from-[#13222c] via-[#1d3544] to-[#13222c] text-white p-[14px] mb-[6px] rounded-[2px] flex items-center justify-between">
            <div>
              <div className="text-[11px] text-[#ffb80c] font-bold uppercase mb-[2px]">
                {match.league} • LIVE
              </div>
              <div className="text-[16px] font-bold">{match.name}</div>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-[5px] bg-[#508d0e] px-[8px] py-[2px] rounded-[3px] text-[11px] font-bold">
                <span className="w-[6px] h-[6px] rounded-full bg-white live-pulse-dot" />
                <span>{match.timeText}</span>
              </div>
            </div>
          </div>
        )}

        {/* Info Header */}
        <div
          className="h-[32px] bg-white px-[10px] flex items-center justify-between text-[13px] mb-[6px]"
          style={{ borderBottom: "0.8px solid rgb(126, 151, 167)" }}
        >
          <span className="font-bold text-[#1e1e1e]">{match.name}</span>
          <span className="text-[11px] text-[#666666]">
            {match.isInPlay ? "In-Play" : match.timeText}
          </span>
        </div>

        {/* Match Odds (3-depth Back/Lay Table) */}
        <div className="bg-white border border-[#d4d4d4] mb-[10px] overflow-x-auto">
          <div className="min-w-[600px]">
          <div className="in-play-table-label justify-between">
            <span className="font-bold">Match Odds</span>
            <span className="text-[11px] text-[#dbe6ed]">
              Max 4000 &nbsp;|&nbsp; Matched {match.matched}
            </span>
          </div>

          {/* Sub-header */}
          <div className="h-[21.2px] bg-[#f2f4f5] border-b border-[#c5d0d7] flex items-center justify-between px-[10px] text-[12px] font-bold text-[#1e1e1e]">
            <span>2 selections</span>
            <div className="flex items-center">
              <span className="w-[73px] text-center text-[11px] text-[#555555]">100.3%</span>
              <span className="w-[73px] text-center bg-[#72bbef]">Back all</span>
              <span className="w-[73px] text-center bg-[#faa9ba]">Lay all</span>
              <span className="w-[73px] text-center text-[11px] text-[#555555]">99.6%</span>
            </div>
          </div>

          {[
            { name: teamA, b: b1, l: l1 },
            { name: teamB, b: b2, l: l2 },
          ].map((runner) => {
            const backs = [
              { price: (runner.b - 0.04).toFixed(2), vol: "1.2K" },
              { price: (runner.b - 0.02).toFixed(2), vol: "3.4K" },
              { price: runner.b.toFixed(2), vol: "8.9K" },
            ];
            const lays = [
              { price: runner.l.toFixed(2), vol: "6.1K" },
              { price: (runner.l + 0.02).toFixed(2), vol: "2.8K" },
              { price: (runner.l + 0.04).toFixed(2), vol: "1.5K" },
            ];
            return (
              <div
                key={runner.name}
                className="flex items-center justify-between border-b border-[#e5e5e5] pl-[10px]"
              >
                <span className="text-[12px] font-bold text-[#1e1e1e] truncate pr-2">
                  {runner.name}
                </span>
                <div className="flex items-center shrink-0">
                  {backs.map((cell, idx) => {
                    const bg =
                      idx === 0
                        ? "bg-[#d7e8f4]"
                        : idx === 1
                        ? "bg-[#b7d5eb]"
                        : "bg-[#72bbef]";
                    return (
                      <div
                        key={`b-${idx}`}
                        onClick={() =>
                          setSelection({
                            matchId: match.id,
                            matchName: match.name,
                            runner: runner.name,
                            side: "back",
                            odds: parseFloat(cell.price),
                          })
                        }
                        className={`w-[73px] h-[40px] ${bg} border-l border-white flex flex-col items-center justify-center cursor-pointer hover:brightness-95`}
                      >
                        <span className="text-[11px] font-bold text-[#1e1e1e] leading-tight">
                          {cell.price}
                        </span>
                        <span className="text-[9px] text-[#333333]">
                          {cell.vol}
                        </span>
                      </div>
                    );
                  })}
                  {lays.map((cell, idx) => {
                    const bg =
                      idx === 0
                        ? "bg-[#faa9ba]"
                        : idx === 1
                        ? "bg-[#efd3d9]"
                        : "bg-[#f6e6ea]";
                    return (
                      <div
                        key={`l-${idx}`}
                        onClick={() =>
                          setSelection({
                            matchId: match.id,
                            matchName: match.name,
                            runner: runner.name,
                            side: "lay",
                            odds: parseFloat(cell.price),
                          })
                        }
                        className={`w-[73px] h-[40px] ${bg} border-l border-white flex flex-col items-center justify-center cursor-pointer hover:brightness-95`}
                      >
                        <span className="text-[11px] font-bold text-[#1e1e1e] leading-tight">
                          {cell.price}
                        </span>
                        <span className="text-[9px] text-[#333333]">
                          {cell.vol}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          </div>
        </div>

        {/* Bookmaker Market */}
        <div className="bg-white border border-[#d4d4d4] mb-[10px]">
          <div className="in-play-table-label justify-between">
            <span className="font-bold">Bookmaker Market | Zero Commission</span>
            <span className="text-[11px] text-[#dbe6ed]">Min 1.00 Max 800.00</span>
          </div>
          <div
            className="h-[27.2px] px-[6px] flex items-center justify-between text-[13px] font-bold text-[#1e1e1e]"
            style={{
              backgroundColor: "rgb(228, 241, 249)",
              borderBottom: "0.8px solid rgb(126, 151, 167)",
            }}
          >
            <span>Bookmaker</span>
            <div className="flex items-center">
              <span className="w-[73px] text-center">Back</span>
              <span className="w-[73px] text-center">Lay</span>
            </div>
          </div>

          {[
            { name: teamA, back: "80", lay: "84" },
            { name: teamB, back: "110", lay: "118" },
          ].map((bm) => (
            <div
              key={bm.name}
              className="flex items-center justify-between border-b border-[#e5e5e5] pl-[10px]"
            >
              <span className="text-[12px] font-bold text-[#1e1e1e]">
                {bm.name}
              </span>
              <div className="flex items-center">
                <div
                  onClick={() =>
                    setSelection({
                      matchId: match.id,
                      matchName: match.name,
                      runner: `${bm.name} (BM)`,
                      side: "back",
                      odds: 1 + parseFloat(bm.back) / 100,
                    })
                  }
                  className="w-[73px] h-[40px] bg-[#72bbef] border-l border-white flex items-center justify-center text-[11px] font-bold cursor-pointer"
                >
                  {bm.back}
                </div>
                <div
                  onClick={() =>
                    setSelection({
                      matchId: match.id,
                      matchName: match.name,
                      runner: `${bm.name} (BM)`,
                      side: "lay",
                      odds: 1 + parseFloat(bm.lay) / 100,
                    })
                  }
                  className="w-[73px] h-[40px] bg-[#faa9ba] border-l border-white flex items-center justify-center text-[11px] font-bold cursor-pointer"
                >
                  {bm.lay}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fancy Bet Section */}
        <div className="bg-white border border-[#d4d4d4] mb-[10px]">
          <div className="h-[25px] bg-[#243a48] flex items-center text-[12px]">
            <button
              type="button"
              onClick={() => setFancyTab("fancy")}
              className={`h-full px-[12px] font-bold cursor-pointer border-0 ${
                fancyTab === "fancy"
                  ? "bg-[#0a92a5] text-white"
                  : "bg-transparent text-[#cccccc]"
              }`}
            >
              Fancy Bet
            </button>
            <button
              type="button"
              onClick={() => setFancyTab("premium")}
              className={`h-full px-[12px] font-bold cursor-pointer border-0 ${
                fancyTab === "premium"
                  ? "bg-[#0a92a5] text-white"
                  : "bg-transparent text-[#cccccc]"
              }`}
            >
              Premium Cricket
            </button>
          </div>

          {/* Teal Filter Bar */}
          <div
            className="h-[29.4px] px-[8px] flex items-center gap-[6px] overflow-x-auto no-scrollbar"
            style={{ backgroundColor: "rgb(10, 146, 165)" }}
          >
            {FANCY_FILTERS.map((f) => {
              const active = fancyFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFancyFilter(f)}
                  className={`text-[12px] px-[8px] h-[18.4px] rounded-[4px] border-0 cursor-pointer flex items-center justify-center ${
                    active
                      ? "bg-white text-[#076875] font-bold min-w-[70px]"
                      : "bg-transparent text-white hover:underline"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>

          {/* Fancy Header */}
          <div className="flex items-center justify-between bg-[#e0e6e6] px-[10px] py-[3px] text-[12px] font-bold text-[#1e1e1e]">
            <span>Fancy Bet</span>
            <div className="flex items-center">
              <span className="w-[73px] text-center">No</span>
              <span className="w-[73px] text-center">Yes</span>
              <span className="w-[90px] text-center">Min/Max</span>
            </div>
          </div>

          {fancyRows.map((fr) => (
            <div
              key={fr.id}
              className="flex items-center justify-between border-b border-[#e5e5e5] pl-[10px]"
            >
              <span className="text-[12px] font-bold text-[#1e1e1e]">
                {fr.name}
              </span>
              <div className="flex items-center">
                <div
                  onClick={() =>
                    setSelection({
                      matchId: match.id,
                      matchName: match.name,
                      runner: `${fr.name} (No ${fr.no})`,
                      side: "lay",
                      odds: 2.0,
                    })
                  }
                  className="w-[73px] h-[40px] bg-[#faa9ba] border-l border-white flex flex-col items-center justify-center cursor-pointer"
                >
                  <span className="text-[11px] font-bold text-[#1e1e1e]">
                    {fr.no}
                  </span>
                  <span className="text-[9px] text-[#333333]">{fr.noSize}</span>
                </div>
                <div
                  onClick={() =>
                    setSelection({
                      matchId: match.id,
                      matchName: match.name,
                      runner: `${fr.name} (Yes ${fr.yes})`,
                      side: "back",
                      odds: 2.0,
                    })
                  }
                  className="w-[73px] h-[40px] bg-[#72bbef] border-l border-white flex flex-col items-center justify-center cursor-pointer"
                >
                  <span className="text-[11px] font-bold text-[#1e1e1e]">
                    {fr.yes}
                  </span>
                  <span className="text-[9px] text-[#333333]">{fr.yesSize}</span>
                </div>
                <div className="w-[90px] text-center text-[10px] text-[#555555]">
                  {fr.min}/{fr.max}
                </div>
              </div>
            </div>
          ))}
        </div>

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

