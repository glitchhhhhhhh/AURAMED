"use client";

import { useEffect, useState } from "react";
import { useUserStore } from "@/store/useUserStore";

export function ClientPreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { preferences } = useUserStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    // Apply font size class to document
    const root = document.documentElement;
    root.classList.remove("text-base", "text-lg", "text-xl", "text-2xl");
    
    switch (preferences.fontSize) {
      case "small":
        root.classList.add("text-base");
        break;
      case "medium":
        root.classList.add("text-lg");
        break;
      case "large":
        root.classList.add("text-xl");
        break;
      case "extra-large":
        root.classList.add("text-2xl");
        break;
      default:
        root.classList.add("text-lg");
    }

    if (preferences.highContrast) {
      root.classList.add("contrast-more");
    } else {
      root.classList.remove("contrast-more");
    }

  }, [preferences.fontSize, preferences.highContrast, mounted]);

  // Avoid hydration mismatch by rendering plain children until mounted
  // We can still render children but we apply classes on mount via useEffect
  return <>{children}</>;
}
