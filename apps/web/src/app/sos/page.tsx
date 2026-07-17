"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, Phone, X, ShieldAlert, CheckCircle2, User, Activity, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SOSPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);
  const [isActivated, setIsActivated] = useState(false);
  const [isResolved, setIsResolved] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    if (!isActivated && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !isActivated) {
      handleActivateSOS();
    }
  }, [countdown, isActivated]);

  const handleActivateSOS = () => {
    setIsActivated(true);
    setIsSyncing(true);
    
    // Simulate API call to backend, falling back to local queue if offline
    setTimeout(() => {
      setIsSyncing(false);
      toast.success("Emergency contacts and caregiver notified.");
    }, 1500);
  };

  const handleCancel = () => {
    router.back();
  };

  const handleResolve = () => {
    setIsResolved(true);
    toast.success("SOS Event Resolved and logged.");
  };

  if (isResolved) {
    return (
      <div className="min-h-screen bg-green-50 dark:bg-green-950/20 flex flex-col items-center justify-center p-6 space-y-6">
        <CheckCircle2 className="h-24 w-24 text-green-500 animate-in zoom-in" />
        <h1 className="text-3xl font-bold text-center">SOS Resolved</h1>
        <p className="text-center text-muted-foreground text-lg">The emergency event has been closed and logged in your medical history.</p>
        <Button onClick={() => router.push("/dashboard")} className="h-14 px-8 text-lg rounded-xl">
          Return to Dashboard
        </Button>
      </div>
    );
  }

  if (!isActivated) {
    return (
      <div className="min-h-screen bg-red-600 flex flex-col items-center justify-center p-6 space-y-12">
        <div className="text-center space-y-4">
          <ShieldAlert className="h-32 w-32 text-white mx-auto animate-pulse" />
          <h1 className="text-5xl font-black text-white uppercase tracking-wider">SOS ALERT</h1>
          <p className="text-red-100 text-xl font-medium">Activating emergency response in...</p>
        </div>
        
        <div className="text-9xl font-black text-white">{countdown}</div>
        
        <div className="w-full max-w-md space-y-4">
          <Button 
            onClick={handleActivateSOS} 
            variant="secondary" 
            className="w-full h-20 text-2xl font-bold rounded-2xl bg-white text-red-600 hover:bg-red-50 shadow-2xl"
          >
            ACTIVATE NOW
          </Button>
          <Button 
            onClick={handleCancel} 
            variant="outline" 
            className="w-full h-16 text-xl font-bold rounded-2xl border-2 border-white/50 text-white hover:bg-white/10 bg-transparent"
          >
            Cancel Alert
          </Button>
        </div>
      </div>
    );
  }

  // Active SOS State
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-red-600 h-20 flex items-center justify-between px-4 text-white shadow-md z-10 sticky top-0">
        <div className="flex items-center gap-2">
          <AlertTriangle className="animate-pulse" />
          <h1 className="text-xl font-black tracking-wider">ACTIVE EMERGENCY</h1>
        </div>
        {isSyncing ? (
          <span className="text-sm font-medium opacity-80 flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span> Syncing...
          </span>
        ) : (
          <span className="text-sm font-bold bg-white/20 px-3 py-1 rounded-full">Notified</span>
        )}
      </header>

      <main className="flex-1 p-4 max-w-md mx-auto w-full space-y-6 pb-24">
        <div className="grid grid-cols-2 gap-4">
          <Button className="h-20 flex flex-col gap-2 rounded-2xl bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/40 dark:text-red-100">
            <Phone size={28} />
            <span className="font-bold">Call Ambulance</span>
          </Button>
          <Button className="h-20 flex flex-col gap-2 rounded-2xl bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/40 dark:text-blue-100">
            <Phone size={28} />
            <span className="font-bold">Call Son (Raj)</span>
          </Button>
        </div>

        <Card className="border-red-200 shadow-sm overflow-hidden">
          <div className="bg-red-50 dark:bg-red-900/20 p-4 border-b border-red-100 dark:border-red-900 flex justify-between items-center">
            <h2 className="font-bold text-red-900 dark:text-red-400 flex items-center gap-2">
              <User size={20} /> Medical Profile
            </h2>
            <div className="bg-white dark:bg-zinc-900 p-1 rounded shadow-sm">
              {/* Placeholder for Medical QR */}
              <div className="w-10 h-10 bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-[8px] font-bold text-muted-foreground text-center">QR CODE</div>
            </div>
          </div>
          <CardContent className="p-0 divide-y">
            <ProfileRow label="Name" value="Narendra Sharma" />
            <ProfileRow label="Age / Blood" value="72 Years • O+" />
            <ProfileRow label="Conditions" value="Hypertension, Type 2 Diabetes" alert />
            <ProfileRow label="Allergies" value="Penicillin" alert />
            <div className="p-4 bg-secondary/30">
              <span className="text-sm text-muted-foreground font-bold uppercase mb-2 block">Current Medicines</span>
              <ul className="list-disc pl-5 font-medium space-y-1">
                <li>Metformin (500mg) - Morning/Night</li>
                <li>Amlodipine (5mg) - Morning</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield size={20} className="text-primary" /> Responder Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">This area is for paramedics, doctors, or caregivers to log the resolution of this event.</p>
            <Button onClick={handleResolve} variant="outline" className="w-full h-14 rounded-xl font-bold border-2">
              Mark as Resolved
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function ProfileRow({ label, value, alert = false }: any) {
  return (
    <div className="flex justify-between items-center p-4">
      <span className="text-muted-foreground font-medium">{label}</span>
      <span className={`font-bold ${alert ? 'text-red-600 dark:text-red-400' : ''}`}>{value}</span>
    </div>
  );
}
