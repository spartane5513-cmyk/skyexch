"use client";

import React from "react";
import Image from "next/image";

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DownloadAppModal({
  isOpen,
  onClose,
}: DownloadAppModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[4px] flex flex-col w-full max-w-[440px]"
        style={{ boxShadow: "rgba(0, 0, 0, 0.5) 0px 4px 5px 0px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="h-[56px] px-[24px] flex items-center shrink-0"
          style={{ borderBottom: "0.8px solid rgb(224, 230, 230)" }}
        >
          <span className="w-[4px] h-[20px] bg-[#ffb80c] mr-[10px] inline-block shrink-0" />
          <h3 className="text-[18px] font-bold text-[#1e1e1e] m-0 leading-[24px]">
            Scan to download Android APP
          </h3>
        </div>

        {/* QR Code Body */}
        <div className="p-[24px] flex flex-col items-center justify-center">
          <Image
            src="https://www.skyexch.biz/assets/5.2.2-qrcode.By41tBRK.png"
            alt="QR Code"
            width={210}
            height={210}
            className="w-[210px] h-[210px] object-contain block"
          />
          <span className="mt-[10px] text-[12px] text-[#666666]">
            v1.15 - 2025/09/17 - 3.1MB
          </span>
        </div>

        {/* Footer Close Button */}
        <div className="h-[66.8px] py-[12px] flex items-center justify-center shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-[168px] h-[42px] rounded-[4px] text-[16px] font-bold cursor-pointer hover:brightness-110"
            style={{
              backgroundImage:
                "linear-gradient(rgb(71, 71, 71) 0%, rgb(7, 7, 7) 100%)",
              color: "rgb(255, 182, 0)",
              border: "0.8px solid rgb(34, 34, 34)",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

