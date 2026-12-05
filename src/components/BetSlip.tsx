"use client";

import React, { useState } from "react";

export interface BetSelection {
  matchId: string;
  matchName: string;
  runner: string;
  side: "back" | "lay";
  odds: number;
}

interface BetSlipProps {
  selection: BetSelection | null;
  onClear: () => void;
  onPlaceBet: () => void;
}

export default function BetSlip({
  selection,
  onClear,
  onPlaceBet,
}: BetSlipProps) {
  const [stake, setStake] = useState<string>("100");
  const [collapsed, setCollapsed] = useState(false);

  const numericStake = parseFloat(stake) || 0;
  const profit = selection
    ? selection.side === "back"
      ? (numericStake * (selection.odds - 1)).toFixed(2)
      : numericStake.toFixed(2)
    : "0.00";

  return (
    <aside
      className={`w-full lg:w-[320px] xl:w-[390.4px] shrink-0 bg-white self-start flex flex-col ${
        collapsed ? "" : "lg:min-h-[613px]"
      }`}
    >
      <div
        className="h-[26px] px-[10px] flex items-center justify-between text-white text-[12px]"
        style={{
          backgroundImage: "linear-gradient(rgb(45, 74, 92), rgb(32, 56, 70))",
          borderBottom: "0.8px solid rgb(197, 208, 215)",
          boxShadow: "rgba(0, 0, 0, 0.1) 0px 2px 0px 0px",
        }}
      >
        <span className="font-normal">Bet Slip</span>
        <div className="flex items-center gap-[8px]">
          {selection && (
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] font-normal text-[#ffd466] hover:underline cursor-pointer bg-transparent border-0 p-0"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle Bet Slip"
            className="text-white/80 hover:text-white text-[11px] bg-transparent border-0 p-0 cursor-pointer"
          >
            {collapsed ? "▼" : "▲"}
          </button>
        </div>
      </div>

      {!collapsed && (
        <>
          {!selection ? (
            <div className="bg-white p-[12px] text-[12px] text-[#1e1e1e]">
              Click on the odds to add selections to the betslip.
            </div>
          ) : (
            <div
              className={`p-[10px] text-[12px] ${
                selection.side === "back" ? "bg-[#d4e9fa]" : "bg-[#f9dbe2]"
              }`}
            >
              <div className="flex items-center justify-between font-bold text-[#1e1e1e] mb-[4px]">
                <span className="truncate pr-2">{selection.matchName}</span>
                <span
                  className={`px-[5px] py-[1px] rounded-[2px] text-[10px] uppercase ${
                    selection.side === "back"
                      ? "bg-[#72bbef] text-[#1e1e1e]"
                      : "bg-[#faa9ba] text-[#1e1e1e]"
                  }`}
                >
                  {selection.side}
                </span>
              </div>
              <div className="text-[11px] text-[#333333] mb-[8px]">
                Runner: <strong>{selection.runner}</strong>
              </div>

              <div className="grid grid-cols-2 gap-[6px] mb-[8px]">
                <div>
                  <label className="block text-[10px] text-[#555555] mb-[2px]">
                    Odds
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={selection.odds}
                    className="w-full h-[24px] px-[6px] bg-white border border-[#bbbbbb] rounded-[2px] text-[12px] font-bold text-[#1e1e1e]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#555555] mb-[2px]">
                    Stake
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={stake}
                    onChange={(e) => setStake(e.target.value)}
                    className="w-full h-[24px] px-[6px] bg-white border border-[#bbbbbb] rounded-[2px] text-[12px] font-bold text-[#1e1e1e]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-[4px] mb-[8px]">
                {[100, 500, 1000, 5000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setStake(String(amt))}
                    className="px-[6px] py-[2px] bg-white border border-[#bbbbbb] rounded-[2px] text-[10px] font-bold hover:bg-[#fff6d6] cursor-pointer"
                  >
                    +{amt}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] mb-[8px]">
                <span>{selection.side === "back" ? "Profit" : "Liability"}:</span>
                <strong className="text-[#1e1e1e]">{profit}</strong>
              </div>

              <div className="flex gap-[6px]">
                <button
                  type="button"
                  onClick={onClear}
                  className="flex-1 h-[26px] bg-white border border-[#bbbbbb] rounded-[3px] text-[11px] font-bold cursor-pointer hover:bg-[#f2f2f2]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={onPlaceBet}
                  className="flex-1 h-[26px] bg-[#ffb80c] border border-[#d69900] rounded-[3px] text-[11px] font-bold text-[#1e1e1e] cursor-pointer hover:brightness-95"
                >
                  Place Bet
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </aside>
  );
}
