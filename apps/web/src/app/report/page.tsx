"use client";

import { ArrowLeft, Sparkles, Activity, Heart, Droplets, ArrowUpRight, ArrowDownRight, Minus, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function AIWeeklyReportPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-secondary/30 dark:bg-zinc-950 pb-20">
      <header className="h-20 bg-background flex items-center justify-between px-4 sticky top-0 z-10 border-b">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-2xl font-bold">Weekly Summary</h1>
        </div>
        <Button variant="outline" size="icon" className="rounded-full">
          <Share2 size={20} />
        </Button>
      </header>

      <main className="p-4 max-w-md mx-auto space-y-6 w-full">
        {/* AI Insight Card */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 shadow-none overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles size={100} />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center gap-2 text-primary">
              <Sparkles size={20} className="fill-primary text-primary" />
              Aura's Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed font-medium text-foreground/90 relative z-10">
              "Great job this week! You took <strong>94%</strong> of your medicines on time. Your blood pressure has remained perfectly stable since your last checkup. Just remember to drink a little more water in the afternoons."
            </p>
          </CardContent>
        </Card>

        {/* Adherence */}
        <div>
          <h2 className="text-xl font-bold mb-3">Medicine Adherence</h2>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-foreground font-medium">This Week</span>
                <span className="text-3xl font-bold text-green-500">94%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-4 overflow-hidden flex">
                <div className="bg-green-500 h-full" style={{ width: '94%' }}></div>
                <div className="bg-red-400 h-full" style={{ width: '6%' }}></div>
              </div>
              <div className="flex justify-between mt-3 text-sm font-medium">
                <span className="text-green-600 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Taken: 16</span>
                <span className="text-red-600 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400"></span> Missed: 1</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Trends */}
        <div>
          <h2 className="text-xl font-bold mb-3">Health Trends</h2>
          <div className="grid grid-cols-2 gap-3">
            <TrendCard 
              title="Blood Pressure" 
              value="120/80" 
              trend="Stable" 
              icon={Heart} 
              color="text-red-500" 
              trendIcon={Minus}
            />
            <TrendCard 
              title="Sugar (Fasting)" 
              value="105" 
              unit="mg/dL"
              trend="Slightly Up" 
              icon={Droplets} 
              color="text-blue-500" 
              trendIcon={ArrowUpRight}
              trendColor="text-yellow-500"
            />
          </div>
        </div>

        {/* Doctor Recommendations */}
        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20 dark:border-blue-900">
          <CardContent className="p-5">
            <h3 className="font-bold text-lg mb-2 text-blue-900 dark:text-blue-400">Doctor's Note</h3>
            <p className="text-blue-800 dark:text-blue-300 font-medium">
              "Continue taking Metformin after dinner. We will review your BP logs in our next appointment."
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function TrendCard({ title, value, unit, trend, icon: Icon, color, trendIcon: TrendIcon, trendColor = "text-muted-foreground" }: any) {
  return (
    <Card>
      <CardContent className="p-4 flex flex-col justify-center items-center text-center gap-3">
        <Icon className={`h-8 w-8 ${color}`} />
        <div>
          <p className="text-xs text-muted-foreground font-bold uppercase">{title}</p>
          <div className="flex items-baseline justify-center gap-1 mt-1">
            <span className="text-2xl font-bold">{value}</span>
            {unit && <span className="text-sm font-bold text-muted-foreground">{unit}</span>}
          </div>
        </div>
        <div className={`flex items-center gap-1 text-sm font-bold ${trendColor}`}>
          <TrendIcon size={16} />
          {trend}
        </div>
      </CardContent>
    </Card>
  );
}
