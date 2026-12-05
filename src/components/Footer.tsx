"use client";

import React from "react";

const POLICY_LINKS = [
  "Privacy Policy",
  "Terms and Conditions",
  "Rules and Regulations",
  "KYC",
  "Responsible Gaming",
  "About Us",
  "Self-Exclusion Policy",
  "Underage Policy",
];

export default function Footer() {
  return (
    <footer className="w-full py-[24px] px-[16px] text-center text-[rgba(0,0,0,0.6)] text-[13px]">
      <div className="max-w-[780px] mx-auto flex flex-col items-center gap-[10px]">
        {/* Row 1: WhatsApp */}
        <div className="w-full max-w-[460px] border border-[#cccccc] rounded-[8px] bg-[#f7f7f7] py-[8px] px-[14px] flex items-center justify-center gap-[8px]">
          <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-[#25D366] text-white text-[11px] font-bold">
            W
          </span>
          <a
            href="https://skybiz.short.gy/web1"
            target="_blank"
            rel="noreferrer"
            className="text-[rgba(0,0,0,0.75)] hover:underline font-medium"
          >
            WhatsApp 3
          </a>
          <span className="text-[#999999]">|</span>
          <a
            href="https://skybiz.short.gy/web1"
            target="_blank"
            rel="noreferrer"
            className="text-[rgba(0,0,0,0.75)] hover:underline font-medium"
          >
            WhatsApp 4
          </a>
        </div>

        {/* Row 2: Customer Support */}
        <div className="w-full max-w-[460px] border border-[#cccccc] rounded-[8px] bg-[#f7f7f7] py-[8px] px-[14px] flex items-center justify-center gap-[8px]">
          <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-[#2b6cb0] text-white text-[11px] font-bold">
            C
          </span>
          <a
            href="https://skybiz.short.gy/skycs"
            target="_blank"
            rel="noreferrer"
            className="text-[rgba(0,0,0,0.75)] hover:underline font-medium"
          >
            Customer support1
          </a>
          <span className="text-[#999999]">|</span>
          <a
            href="https://skybiz.short.gy/skycs"
            target="_blank"
            rel="noreferrer"
            className="text-[rgba(0,0,0,0.75)] hover:underline font-medium"
          >
            support2
          </a>
        </div>

        {/* Row 3: Email & Instagram (2-col) */}
        <div className="w-full max-w-[460px] grid grid-cols-2 gap-[10px]">
          <a
            href="mailto:info@skyexchange.com"
            className="border border-[#cccccc] rounded-[8px] bg-[#f7f7f7] py-[8px] px-[12px] flex items-center justify-center gap-[8px] text-[rgba(0,0,0,0.75)] hover:underline font-medium"
          >
            <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded bg-[#555555] text-white text-[10px]">
              @
            </span>
            <span>Email</span>
          </a>
          <a
            href="https://www.instagram.com/skyexchoffficial"
            target="_blank"
            rel="noreferrer"
            className="border border-[#cccccc] rounded-[8px] bg-[#f7f7f7] py-[8px] px-[12px] flex items-center justify-center gap-[8px] text-[rgba(0,0,0,0.75)] hover:underline font-medium"
          >
            <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white text-[10px] font-bold">
              IG
            </span>
            <span>skyexchindia</span>
          </a>
        </div>

        {/* Licensing Box */}
        <div className="w-full max-w-[660px] border border-[#cccccc] rounded-[6px] bg-[#f7f7f7] p-[14px] mt-[8px] flex flex-col sm:flex-row items-center gap-[14px] text-left">
          <div className="shrink-0 w-[68px] h-[68px] rounded-full border-2 border-[#c8a24b] bg-[#1e1e1e] text-[#ffd466] flex flex-col items-center justify-center text-[9px] font-bold text-center leading-tight p-1">
            <span>ANJOUAN</span>
            <span className="text-[7px] text-white font-normal mt-[2px]">GAMING</span>
            <span className="text-[7px] text-[#ffd466] mt-[2px]">LICENSED</span>
          </div>
          <div className="text-[11px] leading-[1.45] text-[rgba(0,0,0,0.68)]">
            <p className="m-0">
              www.skyexch.vip is operated by RWB Solutions International Ltd, registered
              and licensed by the Government of the Autonomous Island of Anjouan, Union
              of Comoros.
            </p>
            <p className="mt-[4px] mb-0">
              Contact: +351926917651 / +351926917279 &nbsp;|&nbsp; Email:{" "}
              <a href="mailto:support@skyexch.art" className="underline">
                support@skyexch.art
              </a>
            </p>
          </div>
        </div>

        {/* Browser Support Notice */}
        <div className="flex flex-col items-center gap-[6px] mt-[6px]">
          <div className="flex items-center gap-[10px]">
            <span className="inline-flex items-center justify-center w-[24px] h-[24px] rounded-full bg-[#4285F4] text-white text-[10px] font-bold">
              Cr
            </span>
            <span className="inline-flex items-center justify-center w-[24px] h-[24px] rounded-full bg-[#FF7139] text-white text-[10px] font-bold">
              Fx
            </span>
          </div>
          <p className="text-[11px] text-[rgba(0,0,0,0.55)] m-0">
            Our website works best in the newest and last prior version of these
            browsers: Google Chrome. Firefox
          </p>
        </div>

        {/* Divider + Policy Links */}
        <div className="w-full border-t border-[#d4d4d4] pt-[12px] mt-[4px]">
          <div className="flex flex-wrap items-center justify-center gap-x-[6px] gap-y-[4px] text-[12px] text-[rgba(0,0,0,0.65)]">
            {POLICY_LINKS.map((label, idx) => (
              <React.Fragment key={label}>
                <a
                  href="#policy"
                  onClick={(e) => e.preventDefault()}
                  className="hover:underline text-[rgba(0,0,0,0.65)]"
                >
                  {label}
                </a>
                {idx < POLICY_LINKS.length - 1 && (
                  <span className="text-[#999999]">-</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Download Android APP */}
        <div className="flex flex-col items-center gap-[4px] mt-[6px]">
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className="bg-gradient-to-b from-[#444444] to-[#1a1a1a] text-white px-[16px] py-[7px] rounded-[4px] text-[12px] font-bold flex items-center gap-[8px] cursor-pointer hover:brightness-110 border border-[#111111]"
          >
            <svg className="w-[15px] h-[15px] text-[#a4c639]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.81 10.81 0 0 0 1 18h22a10.81 10.81 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
            </svg>
            <span>Download Android APP</span>
          </button>
          <span className="text-[11px] text-[rgba(0,0,0,0.5)]">
            v1.15 - 2025/09/17 - 3.1MB
          </span>
        </div>
      </div>
    </footer>
  );
}

