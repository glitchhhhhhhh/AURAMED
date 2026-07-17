"use client";

import { FileQuestion, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white dark:bg-zinc-900 p-12 rounded-[3rem] shadow-xl border border-zinc-100 dark:border-zinc-800 max-w-md w-full space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="mx-auto bg-blue-50 dark:bg-blue-900/20 w-32 h-32 rounded-full flex items-center justify-center">
          <FileQuestion size={64} className="text-primary" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50">404</h1>
          <h2 className="text-2xl font-bold text-zinc-700 dark:text-zinc-300">Page Not Found</h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium text-lg">
            We couldn't find the page you were looking for. It might have been moved or doesn't exist.
          </p>
        </div>

        <div className="space-y-3 pt-4">
          <Button 
            onClick={() => router.back()} 
            variant="outline" 
            className="w-full h-14 text-lg rounded-2xl border-2 font-bold"
          >
            <ArrowLeft className="mr-2" /> Go Back
          </Button>
          <Button 
            onClick={() => router.push("/")} 
            className="w-full h-14 text-lg rounded-2xl font-bold shadow-md"
          >
            <Home className="mr-2" /> Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
