"use client";

import React, { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import LoginModal from "@/components/LoginModal";
import GameHallView from "@/components/GameHallView";
import InPlayView from "@/components/InPlayView";
import MultiMarketView from "@/components/MultiMarketView";
import HighlightView from "@/components/HighlightView";
import MatchDetailView from "@/components/MatchDetailView";
import { MatchEvent } from "@/data/sportsData";

function normalizeHash(rawHash: string): string {
  if (!rawHash || rawHash === "#" || rawHash === "#/" || rawHash === "#/home") {
    return "#/gameHall";
  }
  return rawHash;
}

export default function HomePage() {
  const [route, setRoute] = useState<string>("#/gameHall");
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);

  useEffect(() => {
    const syncFromHash = () => {
      const normalized = normalizeHash(window.location.hash);
      if (window.location.hash !== normalized) {
        window.history.replaceState(null, "", normalized);
      }
      setRoute(normalized);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const navigate = useCallback((hash: string) => {
    const normalized = normalizeHash(hash);
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openMatch = useCallback(
    (match: MatchEvent) => {
      navigate(`#/fullMarket/${match.id}`);
    },
    [navigate]
  );

  const togglePin = useCallback((matchId: string) => {
    setPinnedIds((prev) =>
      prev.includes(matchId)
        ? prev.filter((id) => id !== matchId)
        : [...prev, matchId]
    );
  }, []);

  const isGameHall = route === "#/gameHall";
  const isInPlay = route.startsWith("#/inPlay");
  const isMultiMarket = route.startsWith("#/multiMarket");
  const isHighlight = route.startsWith("#/highlight");
  const isFullMarket = route.startsWith("#/fullMarket/");

  let highlightEventType = "4";
  if (isHighlight) {
    const queryPart = route.split("?")[1] || "";
    const params = new URLSearchParams(queryPart);
    highlightEventType = params.get("eventType") || "4";
  }

  const fullMarketMatchId = isFullMarket
    ? route.replace("#/fullMarket/", "").split("?")[0]
    : "";

  return (
    <div className="min-h-screen flex flex-col bg-[#eeeeee]">
      <Header
        onNavigate={navigate}
        onOpenLoginModal={() => setLoginModalOpen(true)}
      />
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenLoginModal={() => setLoginModalOpen(true)}
      />

      <main className="flex-1 w-full">
        {isGameHall && (
          <GameHallView
            onNavigate={navigate}
            onOpenLoginModal={() => setLoginModalOpen(true)}
          />
        )}

        {isInPlay && (
          <InPlayView
            onOpenLoginModal={() => setLoginModalOpen(true)}
            onOpenMatch={openMatch}
            pinnedIds={pinnedIds}
            onTogglePin={togglePin}
          />
        )}

        {isMultiMarket && (
          <MultiMarketView
            onNavigate={navigate}
            onOpenLoginModal={() => setLoginModalOpen(true)}
            onOpenMatch={openMatch}
            pinnedIds={pinnedIds}
            onTogglePin={togglePin}
          />
        )}

        {isHighlight && (
          <HighlightView
            eventType={highlightEventType}
            onNavigate={navigate}
            onOpenLoginModal={() => setLoginModalOpen(true)}
            onOpenMatch={openMatch}
            pinnedIds={pinnedIds}
            onTogglePin={togglePin}
          />
        )}

        {isFullMarket && (
          <MatchDetailView
            matchId={fullMarketMatchId}
            onNavigate={navigate}
            onOpenLoginModal={() => setLoginModalOpen(true)}
          />
        )}
      </main>

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </div>
  );
}
