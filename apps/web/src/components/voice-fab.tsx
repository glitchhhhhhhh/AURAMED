"use client";

import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "next/navigation";

export function VoiceFab() {
  const router = useRouter();
  const pathname = usePathname();

  // Hide on certain pages where it's not needed or gets in the way
  if (
    pathname === "/" || 
    pathname === "/login" || 
    pathname === "/onboarding" || 
    pathname === "/chat" || 
    pathname.startsWith("/admin") ||
    pathname.startsWith("/doctor") ||
    pathname.startsWith("/caregiver")
  ) {
    return null;
  }

  return (
    <div className="fixed bottom-24 right-4 z-50">
      <Button 
        onClick={() => router.push("/chat")}
        className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/20 text-white flex items-center justify-center animate-bounce [animation-duration:3s]"
      >
        <Mic size={32} />
      </Button>
    </div>
  );
}
