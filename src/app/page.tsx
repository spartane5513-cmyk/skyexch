"use client";

import React, { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";
import GameHallView from "@/components/GameHallView";
import InPlayView from "@/components/InPlayView";
import MultiMarketView from "@/components/MultiMarketView";
import HighlightView from "@/components/HighlightView";

function normalizeHash(rawHash: string): string {
  if (!rawHash || rawHash === "#" || rawHash === "#/" || rawHash === "#/home") {
    return "#/gameHall";
  }
  return rawHash;
}

export default function HomePage() {
  const [route, setRoute] = useState<string>("#/gameHall");
  const [loginModalOpen, setLoginModalOpen] = useState(false);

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

  const isGameHall = route === "#/gameHall";
  const isInPlay = route.startsWith("#/inPlay");
  const isMultiMarket = route.startsWith("#/multiMarket");
  const isHighlight = route.startsWith("#/highlight");

  let highlightEventType = "4";
  if (isHighlight) {
    const queryPart = route.split("?")[1] || "";
    const params = new URLSearchParams(queryPart);
    highlightEventType = params.get("eventType") || "4";
  }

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
          <>
            <GameHallView
              onNavigate={navigate}
              onOpenLoginModal={() => setLoginModalOpen(true)}
            />
            <Footer />
          </>
        )}

        {isInPlay && (
          <>
            <InPlayView onOpenLoginModal={() => setLoginModalOpen(true)} />
            <Footer />
          </>
        )}

        {isMultiMarket && (
          <>
            <MultiMarketView
              onNavigate={navigate}
              onOpenLoginModal={() => setLoginModalOpen(true)}
            />
            <Footer />
          </>
        )}

        {isHighlight && (
          <HighlightView
            eventType={highlightEventType}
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
