"use client";

import React, { useState } from "react";

interface NavbarProps {
  currentRoute: string;
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
}

const NAV_ITEMS = [
  { label: "Home", hash: "#/gameHall" },
  { label: "In-Play", hash: "#/inPlay" },
  { label: "Multi Markets", hash: "#/multiMarket" },
  { label: "Cricket", hash: "#/highlight?eventType=4" },
  { label: "Soccer", hash: "#/highlight?eventType=1" },
  { label: "Tennis", hash: "#/highlight?eventType=2" },
  { label: "Virtual Cricket", hash: "#/highlight?eventType=4&virtual=1" },
  { label: "E-Soccer", hash: "#/highlight?eventType=1&esoccer=1" },
  { label: "Basketball", hash: "#/highlight?eventType=1&basketball=1" },
  { label: "IPL Winner", hash: "#/highlight?eventType=4&ipl=1" },
];

export default function Navbar({
  currentRoute,
  onNavigate,
  onOpenLoginModal,
}: NavbarProps) {
  const [oneClickChecked, setOneClickChecked] = useState(false);

  return (
    <nav className="ind-navbar w-full flex items-center justify-between select-none">
      {/* Left 10 Nav Items */}
      <div className="flex items-center overflow-x-auto no-scrollbar flex-1">
        {NAV_ITEMS.map((item) => {
          const isSelected =
            item.hash === "#/gameHall"
              ? currentRoute === "#/gameHall" || currentRoute === "#/home" || currentRoute === ""
              : currentRoute === item.hash;
          return (
            <a
              key={item.label}
              href={item.hash}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.hash);
              }}
              className={`ind-nav-item ${isSelected ? "selected" : ""}`}
            >
              {item.label}
            </a>
          );
        })}
      </div>

      {/* Right Utility Bar (.menu-right: hidden on mobile <=768px) */}
      <div className="hidden md:flex items-center h-[38px] bg-[#333333] text-white px-[12px] gap-[10px] shrink-0 text-[12px]">
        <span className="whitespace-nowrap">
          Time Zone : <strong className="font-bold">GMT+5:30</strong>
        </span>

        <button
          type="button"
          onClick={() => {
            setOneClickChecked((c) => !c);
            onOpenLoginModal();
          }}
          className="bg-[#222222] text-[#ffc107] font-bold px-[10px] h-[26px] rounded-[3px] inline-flex items-center gap-[5px] cursor-pointer border border-[#444444]"
        >
          <span>{oneClickChecked ? "✓" : "○"}</span>
          <span>One Click Bet</span>
        </button>

        <button
          type="button"
          onClick={onOpenLoginModal}
          aria-label="Settings"
          className="bg-transparent border-0 text-white text-[15px] cursor-pointer p-[2px]"
        >
          ⚙️
        </button>
      </div>
    </nav>
  );
}
