"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Pill, Phone, MessageSquare, AlertTriangle, Activity, Heart, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FamilyDashboard() {
  return (
    <div className="p-4 max-w-md mx-auto space-y-6 pb-24 pt-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Family Portal</h1>
          <p className="text-muted-foreground font-medium">Monitoring Narendra Sharma</p>
        </div>
      </div>

      <div className="flex gap-4">
        <Button className="flex-1 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg">
          <Phone className="mr-2 h-5 w-5" /> Quick Call
        </Button>
        <Button variant="outline" className="flex-1 h-14 rounded-2xl text-lg">
          <MessageSquare className="mr-2 h-5 w-5" /> Chat
        </Button>
      </div>

      <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50 shadow-sm">
        <CardContent className="p-4 flex items-start gap-4">
          <div className="bg-red-100 dark:bg-red-900/50 p-3 rounded-full shrink-0">
            <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h3 className="font-bold text-red-900 dark:text-red-400 text-lg">Missed Medicine</h3>
            <p className="text-sm text-red-800 dark:text-red-300 font-medium mt-1">
              Metformin 500mg was missed at 2:00 PM today.
            </p>
            <Button variant="outline" size="sm" className="mt-3 bg-white dark:bg-zinc-950">
              Remind Patient
            </Button>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
          <Pill className="text-primary" /> Today's Medicines
        </h2>
        <div className="space-y-3">
          <MedicineStatusItem name="Amlodipine 5mg" time="09:00 AM" status="Taken" color="bg-green-500" />
          <MedicineStatusItem name="Metformin 500mg" time="02:00 PM" status="Missed" color="bg-red-500" />
          <MedicineStatusItem name="Atorvastatin 10mg" time="10:00 PM" status="Upcoming" color="bg-yellow-500" />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
          <Activity className="text-primary" /> Health Summary
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <HealthCard title="Blood Pressure" value="130/85" icon={Heart} color="text-red-500" time="Today, 9:30 AM" />
          <HealthCard title="Sugar Level" value="110 mg/dL" icon={Droplets} color="text-blue-500" time="Today, 8:00 AM" />
        </div>
      </div>
    </div>
  );
}

function MedicineStatusItem({ name, time, status, color }: any) {
  return (
    <Card>
      <CardContent className="p-4 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg">{name}</h3>
          <p className="text-muted-foreground font-medium">{time}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`} />
          <span className="font-bold text-sm">{status}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function HealthCard({ title, value, icon: Icon, color, time }: any) {
  return (
    <Card>
      <CardContent className="p-4 flex flex-col justify-center items-center text-center gap-2">
        <Icon className={`h-8 w-8 ${color}`} />
        <div>
          <p className="text-xs text-muted-foreground font-bold uppercase">{title}</p>
          <p className="text-xl font-bold">{value}</p>
          <p className="text-[10px] text-muted-foreground mt-1">{time}</p>
        </div>
      </CardContent>
    </Card>
  );
}
