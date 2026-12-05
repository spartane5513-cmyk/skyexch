"use client";

import React from "react";
import { MatchEvent } from "@/data/sportsData";
import { BetSelection } from "./BetSlip";

interface OddsTableProps {
  title: string;
  matches: MatchEvent[];
  onSelectOdds: (sel: BetSelection) => void;
  onSelectMatch: (match: MatchEvent) => void;
}

const RUNNER_LABELS = ["1", "x", "2"];

export default function OddsTable({
  title,
  matches,
  onSelectOdds,
  onSelectMatch,
}: OddsTableProps) {
  if (matches.length === 0) return null;

  return (
    <div className="mb-[12px] bg-white border border-[#d4d4d4]">
      {/* Sport Header Bar */}
      <div className="in-play-table-label">{title}</div>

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
        {matches.map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between border-b border-[#e5e5e5] hover:bg-[#f9f9f9] min-h-[36px] pl-[10px]"
          >
            {/* Match Name + Time + Badges */}
            <div className="flex-1 min-w-0 pr-[8px] py-[4px] flex items-center justify-between gap-[8px]">
              <div className="flex items-center gap-[6px] min-w-0">
                <a
                  href={`#${m.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectMatch(m);
                  }}
                  className="text-[#2789ce] text-[12px] font-bold hover:underline truncate"
                >
                  {m.name}
                </a>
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
                className={`text-[12px] shrink-0 ${m.isInPlay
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
                        <h3 className="text-[11px] font-bold text-[#1e1e1e] m-0 leading-tight">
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
                        <h3 className="text-[11px] font-bold text-[#1e1e1e] m-0 leading-tight">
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
              title="Add to Multi Markets"
              onClick={() => onSelectMatch(m)}
              className="w-[28px] h-[35px] flex items-center justify-center text-[#999999] hover:text-[#ffb80c] cursor-pointer bg-transparent border-0 shrink-0"
            >
              <svg className="w-[13px] h-[13px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

