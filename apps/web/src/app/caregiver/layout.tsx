"use client";

// Caregiver portal uses a mobile-friendly layout
export default function CaregiverLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 pb-20 bg-green-50/30 dark:bg-zinc-950/30 min-h-screen">
      {children}
    </div>
  );
}
