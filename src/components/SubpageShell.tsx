"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "./Header";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LoginModal from "./LoginModal";
import { getWhatsAppUrl } from "@/utils/whatsapp";

export default function SubpageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const handleNavigate = (hash: string) => {
    if (hash === "#/gameHall" || hash === "#/home" || hash === "") {
      router.push("/");
    } else {
      router.push(`/${hash}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Header onNavigate={handleNavigate} />
      <Navbar
        currentRoute=""
        onNavigate={handleNavigate}
        onOpenLoginModal={() => setLoginModalOpen(true)}
      />

      <main className="flex-1 w-full">{children}</main>

      <Footer onNavigate={handleNavigate} />

      <a
        href={getWhatsAppUrl("Hello, I want to get my Skyexch ID now.")}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-[12px] left-[12px] right-[12px] sm:left-auto sm:right-[20px] sm:bottom-[20px] z-40 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-[16px] px-[24px] py-[14px] rounded-full shadow-2xl flex items-center justify-center gap-[10px] no-underline border-2 border-white/30"
      >
        <svg className="w-[24px] h-[24px] shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.65-3.06-1.32-5.06-4.4-5.21-4.61-.15-.21-1.24-1.65-1.24-3.15s.79-2.24 1.07-2.54c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.61.86 2.11.94 2.26.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.41-.25.69-.15.28.1 1.78.84 2.09.99.3.15.51.23.58.36.08.13.08.74-.17 1.44z" />
        </svg>
        <span>Get Skyexch ID Now</span>
      </a>

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </div>
  );
}

