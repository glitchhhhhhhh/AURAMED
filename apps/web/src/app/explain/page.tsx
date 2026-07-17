"use client";

import { ArrowLeft, Volume2, Info, AlertTriangle, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function MedicineExplainerPage() {
  const router = useRouter();

  const handleSpeak = () => {
    // In production, this would trigger TTS using the Indian Language AI Module
    console.log("Playing explanation audio...");
  };

  return (
    <div className="flex flex-col min-h-screen bg-blue-50/30 dark:bg-zinc-950 pb-20">
      <header className="h-20 bg-background flex items-center px-4 sticky top-0 z-10 border-b">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="mr-2">
          <ArrowLeft size={24} />
        </Button>
        <div>
          <h1 className="text-xl font-bold">Metformin 500mg</h1>
          <p className="text-xs font-medium text-muted-foreground">AI Medicine Explainer</p>
        </div>
      </header>

      <main className="p-4 max-w-md mx-auto space-y-4 w-full">
        {/* Quick Audio Summary */}
        <Card className="bg-primary/5 border-primary/20 shadow-none">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex-1">
              <h3 className="font-bold text-primary">Listen to Explanation</h3>
              <p className="text-sm text-muted-foreground mt-1">Available in Hindi, English, and 10+ languages.</p>
            </div>
            <Button size="icon" className="h-12 w-12 rounded-full shrink-0 animate-pulse" onClick={handleSpeak}>
              <Volume2 size={24} />
            </Button>
          </CardContent>
        </Card>

        {/* Purpose */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Info className="text-blue-500" size={20} />
              What is this for?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium leading-relaxed">
              This medicine helps control your blood sugar levels. It is used to manage Type 2 Diabetes.
            </p>
          </CardContent>
        </Card>

        {/* How to take */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="text-green-500" size={20} />
              How should I take it?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium leading-relaxed">
              Take one tablet <strong className="text-green-600 dark:text-green-400">after food</strong>. Do not take it on an empty stomach as it may cause an upset stomach.
            </p>
          </CardContent>
        </Card>

        {/* Missed Dose */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="text-yellow-500" size={20} />
              If you forget a dose
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium leading-relaxed">
              If you remember on the same day, take it after your next meal. <strong>Never take two tablets together</strong> to make up for a missed one.
            </p>
          </CardContent>
        </Card>

        {/* Side Effects */}
        <Card className="border-red-100 bg-red-50 dark:bg-red-950/20 dark:border-red-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 text-red-700 dark:text-red-400">
              <ShieldCheck size={20} />
              Important Side Effects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium leading-relaxed text-red-900 dark:text-red-300">
              You might feel slightly nauseous in the first few days. <br/><br/>
              <strong>Contact your doctor immediately if:</strong> You feel extremely weak, dizzy, or have trouble breathing.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
