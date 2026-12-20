import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { AppStateProvider } from "@/context/AppStateContext";
import AppShell from "@/components/AppShell";
import Splash, { SPLASH_KEY } from "@/components/Splash";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Civic MGL — Цахим үйлчилгээний нэгдсэн систем",
  description:
    "Civic MGL: иргэдэд зориулсан цахим үйлчилгээний загвар аппликейшн (демо).",
  appleWebApp: { capable: true, title: "Civic MGL", statusBarStyle: "default" },
  // Next 16 only emits the unprefixed mobile-web-app-capable; older iOS reads the apple- one.
  other: { "apple-mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F3F7FC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="mn" className={`${manrope.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen">
        {/* Reloads within a session skip the splash, so swap its blue for the app background before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${SPLASH_KEY}"))document.documentElement.dataset.splashShown=""}catch{}`,
          }}
        />
        {/* App state lives in localStorage, so the shell renders in the browser.
            The splash backdrop is the prerendered HTML until it does. */}
        <Suspense fallback={<Splash />}>
          <AppStateProvider>
            <AppShell>{children}</AppShell>
          </AppStateProvider>
        </Suspense>
      </body>
    </html>
  );
}
