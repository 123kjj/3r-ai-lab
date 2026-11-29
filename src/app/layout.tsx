import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { AuthProvider } from "@/context/AuthContext";
import { ImpactProvider } from "@/context/ImpactContext";

const serif = Fredoka({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});

const sans = Nunito({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "3R-AI: Sort, Learn, Reuse",
  description:
    "An evidence-based material intelligence platform: check an everyday item and compare its realistic reuse, recycling and disposal futures, backed by sourced EPA data.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E8F6FF",
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-CN0WDXY38T";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans bg-paper text-charcoal-800">
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <AuthProvider>
          <ImpactProvider>
            <Nav />
            <main className="pb-24 md:pb-0">{children}</main>
          </ImpactProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
