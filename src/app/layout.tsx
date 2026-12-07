import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://skyexchnew1.com"),
  title: "Sky Exchange | Best Online Betting Id Provider | Sky Exchange Login",
  description:
    "Sky Exchange – India’s Online Betting ID Exchange Platform. Get your Skyexch ID now for Cricket, Soccer, Tennis, Live Casino & more.",
  keywords: [
    "Sky Exchange",
    "Sky Exchange Login",
    "Sky Exchange Register",
    "Sky Exchange Cricket",
    "Sky Exchange ID",
    "Sky Exchange VIP",
    "Sky Exchange App",
    "Sky Exchange Casino",
    "SkyExchange",
    "skyexchnew1",
  ],
  alternates: {
    canonical: "https://skyexchnew1.com",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Sky Exchange | Best Online Betting Id Provider | Sky Exchange Login",
    description:
      "Sky Exchange – India’s Online Betting ID Exchange Platform. Get your Skyexch ID now for Cricket, Soccer, Tennis, Live Casino & more.",
    url: "https://skyexchnew1.com",
    siteName: "Sky Exchange",
    type: "website",
    images: [
      {
        url: "/images/wp-content/uploads/2025/12/Sky-Exchange-Online-Betting-ID-1.webp",
        width: 1500,
        height: 400,
        alt: "Sky Exchange Online Betting ID",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sky Exchange | Best Online Betting Id Provider | Sky Exchange Login",
    description:
      "Sky Exchange – India’s Online Betting ID Exchange Platform.",
    images: [
      "/images/wp-content/uploads/2025/12/Sky-Exchange-Online-Betting-ID-1.webp",
    ],
  },
  icons: {
    icon: [
      {
        url: "/images/wp-content/uploads/2025/05/cropped-unnamed-32x32.jpg",
        sizes: "32x32",
      },
      {
        url: "/images/wp-content/uploads/2025/05/cropped-unnamed-192x192.jpg",
        sizes: "192x192",
      },
    ],
    apple: "/images/wp-content/uploads/2025/05/cropped-unnamed-180x180.jpg",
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
