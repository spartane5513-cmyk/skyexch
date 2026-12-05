import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKYEXCHANGE",
  description: "SKYEXCHANGE - Sports Exchange & Casino GameHall",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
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
