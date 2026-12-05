"use client";

import React from "react";
import { MatchEvent } from "@/data/sportsData";
import { BetSelection } from "./BetSlip";

interface OddsTableProps {
  title: string;
  matches: MatchEvent[];
  onSelectOdds: (sel: BetSelection) => void;
  onSelectMatch: (match: MatchEvent) => void;
  pinnedIds?: string[];
  onTogglePin?: (matchId: string) => void;
}

const RUNNER_LABELS = ["1", "x", "2"];

export default function OddsTable({
  title,
  matches,
  onSelectOdds,
  onSelectMatch,
  pinnedIds = [],
  onTogglePin,
}: OddsTableProps) {
  if (matches.length === 0) return null;

  return (
    <div className="mb-[12px] bg-white border border-[#d4d4d4]">
      {/* Sport Header Bar */}
      <div className="in-play-table-label">{title}</div>

      <div className="w-full overflow-x-auto">
        <div className="min-w-[640px]">
          {/* Table Column Header */}
      <div className="list-table-header flex items-center justify-between border-b border-[#bfc7cd]">
        <div className="flex-1 min-w-0" />
        <div className="w-[100px] text-center shrink-0">Matched</div>
        <div className="flex items-center shrink-0">
          <div className="w-[119.5px] text-center">1</div>
          <div className="w-[119.5px] text-center">x</div>
          <div className="w-[119.5px] text-center">2</div>
        </div>
        <div className="w-[28px] shrink-0" />
      </div>

      {/* Match Rows */}
      <div>
        {matches.map((m) => {
          const isPinned = pinnedIds.includes(m.id);
          return (
            <div
              key={m.id}
              className="flex items-center justify-between border-b border-[#e5e5e5] hover:bg-[#f9f9f9] min-h-[36px] pl-[10px]"
            >
              {/* Match Name + Time + Badges */}
              <div className="flex-1 min-w-0 pr-[8px] py-[4px] flex items-center justify-between gap-[8px]">
                <div className="flex items-center gap-[6px] min-w-0">
                  <a
                    href={`#/fullMarket/${m.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectMatch(m);
                    }}
                    className="text-[#2789ce] text-[12px] font-bold hover:underline truncate"
                  >
                    {m.name}
                  </a>
                  {m.isInPlay && (
                    <span
                      title="Live Streaming"
                      className="inline-flex items-center justify-center w-[15px] h-[12px] bg-[#243a48] text-white text-[8px] rounded-[2px] shrink-0"
                    >
                      ▶
                    </span>
                  )}
                  {m.hasBookmaker && (
                    <span className="bg-[#3b5160] text-white text-[9px] font-bold px-[4px] py-[1px] rounded-[2px] shrink-0">
                      BM
                    </span>
                  )}
                  {m.hasFancy && (
                    <span className="bg-[#508d0e] text-white text-[9px] font-bold px-[4px] py-[1px] rounded-[2px] shrink-0">
                      F
                    </span>
                  )}
                </div>

                <span
                  className={`text-[12px] shrink-0 ${
                    m.isInPlay
                      ? "text-[#508d0e] font-bold"
                      : "text-[#666666] font-normal"
                  }`}
                >
                  {m.timeText}
                </span>
              </div>

              {/* Matched Volume */}
              <div className="w-[100px] text-center text-[11px] text-[#333333] shrink-0 px-[4px]">
                {m.matched}
              </div>

              {/* 1 x 2 Back / Lay Cells */}
              <div className="flex items-center shrink-0">
                {m.odds.map((pair, idx) => {
                  const runnerLabel = RUNNER_LABELS[idx];
                  return (
                    <React.Fragment key={idx}>
                      {pair.back ? (
                        <div
                          onClick={() =>
                            onSelectOdds({
                              matchId: m.id,
                              matchName: m.name,
                              runner: runnerLabel,
                              side: "back",
                              odds: parseFloat(pair.back!),
                            })
                          }
                          className="exchange-bet-info back-1"
                        >
                          <h3 className="text-[11px] font-bold text-[#1e1e1e] m-0 leading-[13.2px]">
                            {pair.back}
                          </h3>
                        </div>
                      ) : (
                        <div className="exchange-bet-info back-empty">
                          <span className="text-[11px]">-</span>
                        </div>
                      )}

                      {pair.lay ? (
                        <div
                          onClick={() =>
                            onSelectOdds({
                              matchId: m.id,
                              matchName: m.name,
                              runner: runnerLabel,
                              side: "lay",
                              odds: parseFloat(pair.lay!),
                            })
                          }
                          className="exchange-bet-info lay-1"
                        >
                          <h3 className="text-[11px] font-bold text-[#1e1e1e] m-0 leading-[13.2px]">
                            {pair.lay}
                          </h3>
                        </div>
                      ) : (
                        <div className="exchange-bet-info lay-empty">
                          <span className="text-[11px]">-</span>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Pin to Multi-Market Icon */}
              <button
                type="button"
                title="Pin to Multi Markets"
                onClick={() => onTogglePin?.(m.id)}
                className="w-[28px] h-[35px] flex items-center justify-center bg-transparent border-0 shrink-0 cursor-pointer"
              >
                <span
                  className={`w-[16px] h-[16px] rounded-full border flex items-center justify-center text-[9px] transition-colors ${
                    isPinned
                      ? "border-[#8eea2a] text-[#508d0e] bg-[#f2ffe5]"
                      : "border-[#c5d0d7] text-[#7e97a7] hover:text-[#8eea2a]"
                  }`}
                >
                  ★
                </span>
              </button>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  </div>
  );
}
