import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkyExchange",
  description: "SkyExchange - Sports Exchange & Casino GameHall",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#eeeeee] text-[#1e1e1e]">
        {children}
      </body>
    </html>
  );
}
