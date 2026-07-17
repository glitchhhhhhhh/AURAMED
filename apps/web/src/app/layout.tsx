import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { ThemeProvider } from "@/components/theme-provider"
import { ClientPreferencesProvider } from "@/components/client-preferences-provider"
import { Toaster } from "@/components/ui/sonner"
import { BottomNav } from "@/components/bottom-nav"
import { VoiceFab } from "@/components/voice-fab"
import { SosFab } from "@/components/sos-fab"

export const metadata: Metadata = {
  title: "AuraMed",
  description: "AI Healthcare Companion for Senior Citizens",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ClientPreferencesProvider>
              <div className="flex-1 pb-20">
                {children}
              </div>
              <Toaster />
              <BottomNav />
              <VoiceFab />
              <SosFab />
            </ClientPreferencesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
