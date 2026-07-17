"use client";

import { BottomNav } from "@/components/bottom-nav";
import { ThemeProvider } from "@/components/theme-provider";
import { ClientPreferencesProvider } from "@/components/client-preferences-provider";
import { Toaster } from "@/components/ui/sonner";

// Family portal uses a mobile-friendly layout similar to patient portal
export default function FamilyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 pb-20 bg-blue-50/30 dark:bg-zinc-950/30 min-h-screen">
      {children}
    </div>
  );
}
