import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sky Exchange | Best Online Betting Id Provider | Sky Exchange Login",
  description:
    "Sky Exchange – India’s Online Betting ID Exchange Platform. Get your Skyexch ID now for Cricket, Soccer, Tennis, Live Casino & more.",
  icons: {
    icon: [
      {
        url: "https://skyexch.ind.in/wp-content/uploads/2025/05/cropped-unnamed-32x32.jpg",
        sizes: "32x32",
      },
      {
        url: "https://skyexch.ind.in/wp-content/uploads/2025/05/cropped-unnamed-192x192.jpg",
        sizes: "192x192",
      },
    ],
    apple:
      "https://skyexch.ind.in/wp-content/uploads/2025/05/cropped-unnamed-180x180.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
