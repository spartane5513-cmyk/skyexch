"use client";

import React, { useState } from "react";

interface NavbarProps {
  currentRoute: string;
  onNavigate: (hash: string) => void;
  onOpenLoginModal: () => void;
}

export default function Navbar({
  currentRoute,
  onNavigate,
  onOpenLoginModal,
}: NavbarProps) {
  const [oneClickChecked, setOneClickChecked] = useState(false);
  const isHome = currentRoute === "#/gameHall" || currentRoute === "#/home" || currentRoute === "";
  const isInPlay = currentRoute.startsWith("#/inPlay");
  const isMulti = currentRoute.startsWith("#/multiMarket");
  const isCricket = currentRoute === "#/highlight?eventType=4";
  const isSoccer = currentRoute === "#/highlight?eventType=1";
  const isTennis = currentRoute === "#/highlight?eventType=2";

  const navClick = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <nav className="sky-navbar w-full mb-[1px] select-none">
      <div className="h-full flex items-center justify-between px-[8px] lg:px-0 lg:ml-[16px] lg:mr-[40px] gap-[8px]">
        {/* Left Navigation Links */}
        <div className="flex items-center h-[30px] overflow-x-auto no-scrollbar flex-1 lg:flex-initial">
          <a
            href="#/gameHall"
            onClick={(e) => navClick(e, "#/gameHall")}
            className={`sky-nav-item ${isHome ? "selected" : ""}`}
          >
            Home
          </a>

          <a
            href="#/inPlay"
            onClick={(e) => navClick(e, "#/inPlay")}
            className={`sky-nav-item ${isInPlay ? "selected" : ""}`}
          >
            In-Play
          </a>

          <a
            href="#/multiMarket"
            onClick={(e) => navClick(e, "#/multiMarket")}
            className={`sky-nav-item ${isMulti ? "selected" : ""}`}
          >
            Multi Markets
          </a>

          <a
            href="#/highlight?eventType=4"
            onClick={(e) => navClick(e, "#/highlight?eventType=4")}
            className={`sky-nav-item relative ${isCricket ? "selected" : ""}`}
          >
            <span>Cricket</span>
            <span className="sky-tag-live -mt-[14px] -ml-[2px]">
              <span className="w-[4px] h-[4px] rounded-full bg-white live-pulse-dot inline-block" />
              <span>8</span>
            </span>
          </a>

          <a
            href="#/highlight?eventType=1"
            onClick={(e) => navClick(e, "#/highlight?eventType=1")}
            className={`sky-nav-item relative ${isSoccer ? "selected" : ""}`}
          >
            <span>Soccer</span>
            <span className="sky-tag-live -mt-[14px] -ml-[2px]">
              <span className="w-[4px] h-[4px] rounded-full bg-white live-pulse-dot inline-block" />
              <span>28</span>
            </span>
          </a>

          <a
            href="#/highlight?eventType=2"
            onClick={(e) => navClick(e, "#/highlight?eventType=2")}
            className={`sky-nav-item relative ${isTennis ? "selected" : ""}`}
          >
            <span>Tennis</span>
            <span className="sky-tag-live -mt-[14px] -ml-[2px]">
              <span className="w-[4px] h-[4px] rounded-full bg-white live-pulse-dot inline-block" />
              <span>2</span>
            </span>
          </a>
        </div>

        {/* Right Navigation Controls */}
        <div className="flex items-center h-[30px] shrink-0">
          <span className="hidden md:inline-block text-[12px] text-[#1e1e1e] px-[10px] whitespace-nowrap">
            Time Zone : <strong className="font-bold">GMT+5:30</strong>
          </span>

          <button
            type="button"
            onClick={() => {
              setOneClickChecked((c) => !c);
              onOpenLoginModal();
            }}
            className="sky-one-click-btn"
          >
            <span className="w-[12px] h-[12px] border border-[#ffb80c] rounded-[2px] inline-flex items-center justify-center text-[9px]">
              {oneClickChecked ? "✓" : ""}
            </span>
            <span>One Click Bet</span>
          </button>

          <button
            type="button"
            onClick={onOpenLoginModal}
            className="sky-setting-btn"
          >
            <span>Setting</span>
            <svg className="w-[13px] h-[13px]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54a7.03 7.03 0 0 0-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.71 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.04.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.58-.24 1.12-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
