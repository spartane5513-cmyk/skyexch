"use client";

import React, { useState } from "react";
import PolicyModal from "./PolicyModal";
import DownloadAppModal from "./DownloadAppModal";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/utils/whatsapp";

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
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <>
      <footer className="w-full pt-[20px] pb-[28px] text-center text-[rgba(0,0,0,0.6)] text-[12px]">
        <div className="w-full max-w-[692px] mx-auto flex flex-col items-center">
          {/* Support Cards (.supports-list-wrap) */}
          <div className="w-full flex flex-col gap-[8px] mb-[20px]">
            {/* Row 1: WhatsApp */}
            <div
              className="w-full h-[58px] px-[14px] py-[7px] rounded-[8px] flex items-center justify-center gap-[10px]"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.5)",
                border: "0.8px solid rgba(0, 0, 0, 0.3)",
              }}
            >
              <svg className="w-[26px] h-[26px] text-[#939393]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.65-3.06-1.32-5.06-4.4-5.21-4.61-.15-.21-1.24-1.65-1.24-3.15s.79-2.24 1.07-2.54c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.61.86 2.11.94 2.26.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.53-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.41-.25.69-.15.28.1 1.78.84 2.09.99.3.15.51.23.58.36.08.13.08.74-.17 1.44z" />
              </svg>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[rgba(0,0,0,0.65)] hover:underline"
              >
                WhatsApp 3
              </a>
              <span className="text-[rgba(0,0,0,0.3)]">|</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[rgba(0,0,0,0.65)] hover:underline"
              >
                WhatsApp 4
              </a>
            </div>

            {/* Row 2: Customer Support */}
            <div
              className="w-full h-[58px] px-[14px] py-[7px] rounded-[8px] flex items-center justify-center gap-[10px]"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.5)",
                border: "0.8px solid rgba(0, 0, 0, 0.3)",
              }}
            >
              <svg className="w-[26px] h-[26px] text-[#939393]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2a7 7 0 0 1 14 0v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 0 0-9-9z" />
              </svg>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[rgba(0,0,0,0.65)] hover:underline"
              >
                Customer support1
              </a>
              <span className="text-[rgba(0,0,0,0.3)]">|</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[rgba(0,0,0,0.65)] hover:underline"
              >
                support2
              </a>
            </div>

            {/* Row 3: Email & Instagram (2-col) */}
            <div className="w-full grid grid-cols-2 gap-[8px]">
              <a
                href="mailto:info@skyexchange.com"
                className="h-[58px] px-[14px] py-[7px] rounded-[8px] flex items-center justify-center gap-[10px] text-[13px] text-[rgba(0,0,0,0.65)] hover:underline"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.5)",
                  border: "0.8px solid rgba(0, 0, 0, 0.3)",
                }}
              >
                <svg className="w-[24px] h-[24px] text-[#939393]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>Email</span>
              </a>

              <a
                href="https://www.instagram.com/skyexchoffficial"
                target="_blank"
                rel="noreferrer"
                className="h-[58px] px-[14px] py-[7px] rounded-[8px] flex items-center justify-center gap-[10px] text-[13px] text-[rgba(0,0,0,0.65)] hover:underline"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.5)",
                  border: "0.8px solid rgba(0, 0, 0, 0.3)",
                }}
              >
                <svg className="w-[24px] h-[24px] text-[#939393]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
                <span>skyexchindia</span>
              </a>
            </div>
          </div>

          {/* Licensing & Info (.power-wrap-container) */}
          <div
            className="w-full py-[10px] px-[10px] mb-[20px] flex flex-col items-center"
            style={{
              borderTop: "0.8px solid rgba(0, 0, 0, 0.3)",
              borderBottom: "0.8px solid rgba(0, 0, 0, 0.3)",
            }}
          >
            <div className="flex items-start gap-[12px] text-left w-full">
              <a
                href="https://verification.anjouangamingboard.org/validate?domain=www.skyexch.biz&seal_id=a35c20a5f1d9111f77bcc5c67ba2d99980e30ad9922fe86c76242ef4e0df52321bacd8d59e07e849d76640aae6b17d19&stamp=14f34c8ef88da07392cda45141246dee"
                target="_blank"
                rel="noreferrer"
                className="shrink-0"
              >
                <img
                  src="https://fccbdc84-f5e3-4dd3-993c-6b30ae4349bc.snippet.anjcdn.org/sealassets/14f34c8ef88da07392cda45141246dee-www.skyexch.biz-a35c20a5f1d9111f77bcc5c67ba2d99980e30ad9922fe86c76242ef4e0df52321bacd8d59e07e849d76640aae6b17d19-c2VhbC5wbmc%3D?status=valid"
                  alt="Anjouan Gaming License"
                  referrerPolicy="no-referrer"
                  className="w-[50px] h-[50px] object-contain"
                />
              </a>
              <div className="flex-1 text-[11px] leading-[1.45] text-[rgba(0,0,0,0.6)]">
                <p className="m-0">
                  www.skyexch.vip is operated by RWB Solutions International Ltd,
                  registered and licensed by the Government of the Autonomous Island
                  of Anjouan, Union of Comoros.
                </p>

                <div
                  className="w-full max-w-[400px] ml-auto mt-[7px] pt-[7px] flex flex-wrap items-center justify-between gap-[8px] text-[11px]"
                  style={{ borderTop: "0.8px solid rgba(0, 0, 0, 0.3)" }}
                >
                  <span className="inline-flex items-center gap-[4px]">
                    <svg className="w-[11px] h-[11px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                    {WHATSAPP_DISPLAY}
                  </span>
                  <a
                    href="mailto:support@skyexch.art"
                    className="inline-flex items-center gap-[4px] hover:underline text-[rgba(0,0,0,0.6)]"
                  >
                    <svg className="w-[11px] h-[11px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    support@skyexch.art
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Browser Support (.browser-wrap) */}
          <div className="mb-[10px] text-center text-[11px] leading-[14.96px] text-[#a6a6a6]">
            <div className="flex items-center justify-center gap-[10px] mb-[6px]">
              <svg className="w-[20px] h-[20px] text-[#a6a6a6]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4a6 6 0 0 1 5.65 4H12c-1.66 0-3 1.34-3 3 0 .48.12.93.32 1.33L6.66 9.7A6.01 6.01 0 0 1 12 6zm-6 6c0-1.01.25-1.96.69-2.8l2.82 4.88A3.005 3.005 0 0 0 12 15c.26 0 .51-.04.74-.1l-2.3 3.98A6.01 6.01 0 0 1 6 12zm6 6c-.45 0-.89-.06-1.31-.15l2.57-4.45c.46-.53.74-1.22.74-1.97 0-.15-.02-.29-.04-.43h3.95A6.01 6.01 0 0 1 12 18z" />
              </svg>
              <svg className="w-[20px] h-[20px] text-[#a6a6a6]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.95 14.32c-1.36 1.24-3.16 1.85-5.05 1.65-2.66-.27-4.96-2.29-5.48-4.93-.4-2.01.21-3.98 1.48-5.34-.38 1.07-.37 2.26.07 3.31.49 1.18 1.49 2.09 2.71 2.45.28.08.45.37.39.65-.06.27-.31.46-.59.45-1.12-.04-2.19-.54-2.92-1.39-.04.95.24 1.91.85 2.71 1.15 1.52 3.17 2.13 4.97 1.5 1.63-.57 2.79-2.02 2.97-3.75.15-1.45-.41-2.85-1.48-3.78-.24-.21-.27-.57-.06-.81.21-.24.57-.27.81-.06 1.54 1.33 2.34 3.33 2.12 5.41-.14 1.35-.69 2.59-1.79 3.93z" />
              </svg>
            </div>
            <p className="m-0">
              Our website works best in the newest and last prior version of these
              browsers: Google Chrome. Firefox
            </p>
          </div>

          {/* Policy Links (.policy-wrap) */}
          <div
            className="w-full pt-[10px] text-center"
            style={{ borderTop: "0.8px solid rgba(0, 0, 0, 0.3)" }}
          >
            <div className="flex flex-wrap items-center justify-center gap-y-[4px]">
              {POLICY_LINKS.map((label, idx) => (
                <React.Fragment key={label}>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(label)}
                    className="mx-[6px] text-[12px] text-[rgba(0,0,0,0.6)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    {label}
                  </button>
                  {idx < POLICY_LINKS.length - 1 && (
                    <span className="text-[rgba(0,0,0,0.4)]">-</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Download Android APP */}
          <div className="flex flex-col items-center gap-[4px] mt-[14px]">
            <button
              type="button"
              onClick={() => setDownloadModalOpen(true)}
              className="block w-[155px] h-[44px] bg-contain bg-center bg-no-repeat cursor-pointer bg-transparent border-0 p-0"
              style={{
                backgroundImage:
                  "url('https://www.skyexch.biz/assets/5.2.2-btn-appdl-android.DX9R0ry2.png')",
              }}
              aria-label="Download Android APP"
            />
            <span className="text-[10px] text-[rgba(0,0,0,0.6)]">
              v1.15 - 2025/09/17 - 3.1MB
            </span>
          </div>
        </div>
      </footer>

      <PolicyModal
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
      <DownloadAppModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </>
  );
}
