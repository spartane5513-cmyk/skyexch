"use client";

import React, { useState } from "react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [captcha, setCaptcha] = useState("7391");
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const refreshCaptcha = () => {
    setCaptcha(Math.floor(1000 + Math.random() * 9000).toString());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setFeedback("Please enter Username and Password.");
      return;
    }
    if (code.trim() !== captcha) {
      setFeedback("Validation code does not match.");
      refreshCaptcha();
      return;
    }
    setFeedback("Demo mode: login requires an active SkyExchange account.");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] rounded-[6px] overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-[10px] top-[8px] z-10 w-[24px] h-[24px] rounded-full bg-black/25 text-[#1e1e1e] hover:bg-black/40 hover:text-white flex items-center justify-center font-bold text-[14px] cursor-pointer"
        >
          ×
        </button>

        {/* Left Dark Sports Collage Panel */}
        <div className="bg-gradient-to-br from-[#232526] via-[#141414] to-[#000000] p-6 flex flex-col items-center justify-center text-center relative min-h-[300px]">
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center grayscale"
            style={{
              backgroundImage:
                "url('https://www.skyexch.biz/source/share/mobile/images/gamehall/banner_sports.png')",
            }}
          />
          <div className="relative z-10 flex flex-col items-center">
            <img
              src="https://www.skyexch.biz/source/labels/skyexchange/desktop/images/logo.png"
              alt="SKYEXCH"
              referrerPolicy="no-referrer"
              className="w-[96px] h-[96px] object-contain mb-3"
            />
            <div className="text-[#ffb80c] text-[18px] font-bold tracking-wider">
              SKYEXCH
            </div>
            <div className="text-[#cccccc] text-[11px] mt-1">
              India&apos;s Biggest Exchange
            </div>
          </div>
        </div>

        {/* Right Amber Login Panel */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#ffb80c] p-6 flex flex-col justify-center gap-[10px]"
        >
          <h2 className="text-[#1e1e1e] text-[16px] font-bold m-0 mb-[4px]">
            Please login to continue
          </h2>

          <div className="flex flex-col gap-[4px]">
            <label className="text-[11px] font-bold text-[#1e1e1e]">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="bg-white border border-[#b8860b] rounded-[4px] h-[32px] px-3 text-[12px] text-[#1e1e1e] outline-none"
            />
          </div>

          <div className="flex flex-col gap-[4px]">
            <label className="text-[11px] font-bold text-[#1e1e1e]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="bg-white border border-[#b8860b] rounded-[4px] h-[32px] px-3 text-[12px] text-[#1e1e1e] outline-none"
            />
          </div>

          <div className="flex flex-col gap-[4px]">
            <label className="text-[11px] font-bold text-[#1e1e1e]">
              Validation Code
            </label>
            <div className="flex items-center gap-[6px]">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Validation Code"
                maxLength={4}
                className="bg-white border border-[#b8860b] rounded-[4px] h-[32px] px-3 text-[12px] text-[#1e1e1e] outline-none flex-1 min-w-0"
              />
              <button
                type="button"
                onClick={refreshCaptcha}
                title="Refresh code"
                className="bg-white border border-[#b8860b] rounded-[4px] h-[32px] px-3 text-[14px] font-bold italic tracking-widest text-[#1e1e1e] cursor-pointer shrink-0"
              >
                {captcha}
              </button>
            </div>
          </div>

          {feedback && (
            <div className="bg-[#1e1e1e] text-[#ffb80c] text-[11px] px-2.5 py-1.5 rounded">
              {feedback}
            </div>
          )}

          <button
            type="submit"
            className="mt-[4px] h-[34px] rounded-[4px] bg-gradient-to-b from-[#444444] to-[#1a1a1a] text-[#ffb80c] text-[13px] font-bold cursor-pointer hover:brightness-110 border border-[#111111]"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

