"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { 
  Bell, 
  CloudSun, 
  Droplet, 
  Activity, 
  HeartPulse, 
  Camera, 
  Stethoscope, 
  Users, 
  BookOpen, 
  PhoneCall, 
  Pill,
  Crown,
  ChevronRight
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/store/useUserStore";

export default function DashboardPage() {
  const { user } = useUserStore();
  const [currentTime, setCurrentTime] = useState(new Date());
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const greeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-primary">
            {greeting()}, {user?.name || "Mr. Sharma"}
          </h1>
          <p className="text-muted-foreground text-lg font-medium">
            {format(currentTime, "EEEE, d MMMM yyyy")} • {format(currentTime, "h:mm a")}
          </p>
        </div>
        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-secondary/50">
          <Bell className="h-6 w-6" />
        </Button>
      </div>

      {/* Weather Placeholder */}
      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-none shadow-sm">
        <CardContent className="p-4 flex items-center gap-4">
          <CloudSun className="h-10 w-10 text-yellow-500" />
          <div>
            <p className="font-semibold text-lg">28°C, Mostly Sunny</p>
            <p className="text-sm opacity-80">Perfect day for a short walk</p>
          </div>
        </CardContent>
      </Card>

      {/* Explore Plans Premium Banner */}
      <div 
        className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-4 text-white shadow-lg flex items-center justify-between cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02]" 
        onClick={() => router.push("/plans")}
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">Explore Plans</h2>
            <div className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Crown size={12} /> Premium
            </div>
          </div>
          <p className="text-purple-100 text-sm font-medium">Unlock powerful healthcare features</p>
        </div>
        <div className="bg-white/10 p-3 rounded-full">
          <ChevronRight size={24} className="text-white" />
        </div>
      </div>

      {/* Next Medicine Card */}
      <Card className="border-primary/20 shadow-md">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Pill className="h-5 w-5 text-primary" />
            Next Medicine at 2:00 PM
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center bg-secondary/30 p-3 rounded-xl mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-red-500" />
              </div>
              <div>
                <p className="font-bold text-lg">Metformin</p>
                <p className="text-muted-foreground">500mg • After Lunch</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold">1 Tablet</p>
            </div>
          </div>
          <Button className="w-full h-14 text-lg rounded-xl" size="lg">
            Mark as Taken
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions Grid */}
      <div>
        <h2 className="text-xl font-bold mb-3">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-3">
          <QuickAction icon={Camera} label="Scan Rx" href="/scan" color="bg-blue-100 text-blue-700 dark:bg-blue-900/50" />
          <QuickAction icon={Activity} label="Logs" href="/health" color="bg-green-100 text-green-700 dark:bg-green-900/50" />
          <QuickAction icon={Stethoscope} label="Doctor" href="/doctor/dashboard" color="bg-purple-100 text-purple-700 dark:bg-purple-900/50" />
          <QuickAction icon={BookOpen} label="Reports" href="/report" color="bg-orange-100 text-orange-700 dark:bg-orange-900/50" />
        </div>
      </div>

      {/* Health Summary */}
      <div>
        <h2 className="text-xl font-bold mb-3">Today's Health</h2>
        <div className="grid grid-cols-2 gap-3">
          <HealthCard icon={Droplet} label="Water" value="3 / 8 Glasses" color="text-blue-500" />
          <HealthCard icon={HeartPulse} label="BP" value="120/80" color="text-red-500" />
        </div>
      </div>

      {/* Floating SOS Button Placeholder (We'll make a real floating one next) */}
      <div className="fixed bottom-24 right-4 z-50">
        <Button 
          className="rounded-full w-20 h-20 bg-red-600 hover:bg-red-700 text-white shadow-xl flex flex-col gap-1 border-4 border-white dark:border-zinc-900"
        >
          <PhoneCall size={28} />
          <span className="font-bold text-sm">SOS</span>
        </Button>
      </div>
    </div>
  );
}

import Link from "next/link";

function QuickAction({ icon: Icon, label, href, color }: any) {
  return (
    <Link href={href} className="flex flex-col items-center gap-2 group">
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color} shadow-sm group-hover:scale-105 transition-transform`}>
        <Icon size={28} strokeWidth={2.5} />
      </div>
      <span className="text-sm font-medium text-center leading-tight">{label}</span>
    </Link>
  );
}

function HealthCard({ icon: Icon, label, value, color }: any) {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-4 flex items-center gap-3">
        <div className={`p-3 rounded-full bg-secondary ${color}`}>
          <Icon size={24} />
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">{label}</p>
          <p className="font-bold text-lg">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
