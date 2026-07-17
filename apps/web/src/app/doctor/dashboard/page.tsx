"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, AlertTriangle, Pill, Clock, Activity, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DoctorDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground mt-2">Here's what's happening with your patients today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Today's Appointments" value="12" icon={Clock} color="text-blue-500" />
        <StatCard title="Critical Patients" value="3" icon={AlertTriangle} color="text-red-500" />
        <StatCard title="Missed Medicines" value="8" icon={Pill} color="text-yellow-500" />
        <StatCard title="Pending Prescriptions" value="5" icon={FileText} color="text-green-500" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Recent SOS Alerts */}
        <Card className="col-span-1 lg:col-span-3 border-red-200 dark:border-red-900/50">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" /> Recent SOS Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AlertItem patient="Narendra Sharma" time="10 mins ago" reason="High Blood Pressure (180/110)" />
            <AlertItem patient="Ramesh Gupta" time="1 hour ago" reason="Missed 3 consecutive doses" />
            <AlertItem patient="Kavita Desai" time="2 hours ago" reason="Fall detected by wearable" />
          </CardContent>
        </Card>

        {/* Adherence & Reports */}
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" /> Overall Medicine Adherence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center h-48 space-y-4">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle className="text-secondary stroke-current" strokeWidth="10" cx="50" cy="50" r="40" fill="transparent" />
                  <circle className="text-green-500 progress-ring stroke-current" strokeWidth="10" strokeLinecap="round" cx="50" cy="50" r="40" fill="transparent" strokeDasharray="251.2" strokeDashoffset="45" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-2xl font-bold">82%</span>
                  <span className="text-xs text-muted-foreground">This Week</span>
                </div>
              </div>
              <p className="text-muted-foreground text-sm font-medium">8 patients require immediate attention</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <Button variant="outline" className="w-full h-12">View Weekly Statistics</Button>
              <Button className="w-full h-12">Generate Report</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className={`h-5 w-5 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

function AlertItem({ patient, time, reason }: any) {
  return (
    <div className="flex flex-col gap-1 p-3 bg-red-50 dark:bg-red-950/30 rounded-xl border border-red-100 dark:border-red-900">
      <div className="flex justify-between items-center">
        <span className="font-bold text-red-900 dark:text-red-400">{patient}</span>
        <span className="text-xs font-semibold text-red-600 dark:text-red-500">{time}</span>
      </div>
      <span className="text-sm text-red-800 dark:text-red-300">{reason}</span>
    </div>
  );
}
