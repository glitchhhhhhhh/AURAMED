"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "next/navigation";

export function SosFab() {
  const router = useRouter();
  const pathname = usePathname();

  // Hide on certain pages
  if (
    pathname === "/" || 
    pathname === "/login" || 
    pathname === "/onboarding" || 
    pathname === "/sos" ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/doctor") ||
    pathname.startsWith("/caregiver")
  ) {
    return null;
  }

  return (
    <div className="fixed bottom-24 left-4 z-50">
      <Button 
        onClick={() => router.push("/sos")}
        className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 shadow-xl shadow-red-500/30 text-white flex items-center justify-center animate-pulse"
      >
        <AlertTriangle size={32} />
      </Button>
    </div>
  );
}
