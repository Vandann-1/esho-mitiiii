import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import MusicControl from "@/components/MusicControl";
import FloatingHearts from "@/components/FloatingHearts";
import { SITE_META } from "@/data/content";

export const metadata: Metadata = {
  title: `${SITE_META.title} | For Muskaan`,
  description: SITE_META.subtitle,
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400..700;1,400..700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-blushbg font-body text-darktext selection:bg-babypink selection:text-darktext">
        <FloatingHearts count={14} />
        <Navigation />
        <div className="relative z-10">{children}</div>
        <MusicControl />
      </body>
    </html>
  );
}
