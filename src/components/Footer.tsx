"use client";

import React, { useState } from "react";
import PolicyModal from "./PolicyModal";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/utils/whatsapp";

interface FooterProps {
  onNavigate?: (hash: string) => void;
}

const SOCIAL_ROW_1 = ["Facebook", "twitter", "Instagram"];
const SOCIAL_ROW_2 = ["Linkedin", "Pinterest", "Threads"];

const BOTTOM_LINKS = [
  "About Us",
  "Privacy Policy",
  "Terms and Conditions",
  "Refund Policy",
  "Contact US",
  "App",
];

export default function Footer({ onNavigate }: FooterProps) {
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  const handlePolicyClick = (label: string) => {
    if (label === "Contact US") {
      window.open(getWhatsAppUrl("Hello, I need support on Sky Exchange."), "_blank", "noopener,noreferrer");
      return;
    }
    if (label === "Refund Policy") {
      setActivePolicy("Terms and Conditions");
      return;
    }
    if (label === "App") {
      window.open(getWhatsAppUrl("Hello, please send me the Sky Exchange App APK."), "_blank", "noopener,noreferrer");
      return;
    }
    setActivePolicy(label);
  };

  return (
    <>
      <footer className="w-full pt-[24px] pb-[70px] px-[8px] sm:px-[16px] text-center bg-black text-white">
        <div className="w-full max-w-[760px] mx-auto flex flex-col items-center">
          {/* Support White Pills */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-[10px] mb-[14px]">
            <a
              href={getWhatsAppUrl("Hello, I need Customer Support on Sky Exchange.")}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto min-w-[270px] bg-white text-[#1e1e1e] rounded-full px-[20px] py-[10px] flex items-center justify-center gap-[8px] text-[13px] font-medium hover:bg-[#f2f2f2] no-underline"
            >
              <span aria-hidden="true">🎧</span>
              <span>Customer support1</span>
              <span className="text-[#888888]">|</span>
              <span>Support2</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto min-w-[270px] bg-white text-[#1e1e1e] rounded-full px-[20px] py-[10px] flex items-center justify-center gap-[8px] text-[13px] font-medium hover:bg-[#f2f2f2] no-underline"
            >
              <span aria-hidden="true">💬</span>
              <span>WhatsApp 3</span>
              <span className="text-[#888888]">|</span>
              <span>WhatsApp 4</span>
            </a>
          </div>

          {/* Social Pills (2 rows of 3) */}
          <div className="w-full max-w-[540px] space-y-[8px] mb-[18px]">
            <div className="grid grid-cols-3 gap-[8px]">
              {SOCIAL_ROW_1.map((name) => (
                <a
                  key={name}
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white text-[#1e1e1e] rounded-full py-[7px] px-[12px] text-[12px] font-bold hover:bg-[#f2f2f2] no-underline flex items-center justify-center"
                >
                  {name}
                </a>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-[8px]">
              {SOCIAL_ROW_2.map((name) => (
                <a
                  key={name}
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white text-[#1e1e1e] rounded-full py-[7px] px-[12px] text-[12px] font-bold hover:bg-[#f2f2f2] no-underline flex items-center justify-center"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Bordered Dark Legal / Copyright Box */}
          <div className="w-full border border-[#3a3a3a] rounded-[8px] bg-[#0d0d0d] p-[16px] text-[12px] text-[#cccccc] leading-[1.6] mb-[16px] space-y-[4px]">
            <p className="m-0 font-bold text-white">
              © 2025 skyexchnew1.com. All Rights Reserved.
            </p>
            <p className="m-0">Skyexchnage is operated by Sky Exchange.</p>
            <p className="m-0">
              This platform is for entertainment purposes only. Users must be
              18+ and are encouraged to play responsibly.
            </p>
            <p className="m-0">
              For support and verified deposit details, contact our official
              support team ({WHATSAPP_DISPLAY}).
            </p>
            <p className="m-0 text-[#aaaaaa]">
              Disclaimer: We do not authorize any third-party agents. Please
              register directly through the website.
            </p>
          </div>

          {/* Browser Support Notice */}
          <div className="mb-[14px] text-[12px] text-[#aaaaaa] leading-[1.5]">
            <p className="m-0">
              Our website works best in the newest and last prior version of
              these browsers:
            </p>
            <p className="m-0 font-bold text-[#cccccc]">
              Google Chrome. Firefox
            </p>
          </div>

          {/* Bottom Policy Links */}
          <div className="w-full border-t border-[#2b2b2b] pt-[12px]">
            <div className="flex flex-wrap items-center justify-center gap-y-[6px]">
              {BOTTOM_LINKS.map((label, idx) => (
                <React.Fragment key={label}>
                  <button
                    type="button"
                    onClick={() => {
                      if (label === "Home" && onNavigate) {
                        onNavigate("#/gameHall");
                      } else {
                        handlePolicyClick(label);
                      }
                    }}
                    className="mx-[6px] px-[4px] py-[6px] text-[12px] text-[#dddddd] hover:text-[#ffc107] hover:underline bg-transparent border-0 cursor-pointer"
                  >
                    {label}
                  </button>
                  {idx < BOTTOM_LINKS.length - 1 && (
                    <span className="text-[#555555]">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <PolicyModal
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </>
  );
}
