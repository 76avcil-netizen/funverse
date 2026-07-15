import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Ambient } from "@/components/Ambient";
import { NavBar } from "@/components/NavBar";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "FunVerse — One More Click...",
  description:
    "A beautiful interactive entertainment platform full of small enjoyable experiences. Smile, relax, and have fun.",
  keywords: ["fun", "games", "entertainment", "relax", "FunVerse"],
  openGraph: {
    title: "FunVerse",
    description: "One more click...",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a14",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Ambient />
        <Providers>
          <NavBar />
          <PageTransition>{children}</PageTransition>
        </Providers>
      </body>
    </html>
  );
}
