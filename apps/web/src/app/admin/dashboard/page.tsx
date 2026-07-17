"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCog, Building2, AlertTriangle, Activity, Pill, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Platform Overview</h2>
        <p className="text-muted-foreground mt-2">Real-time statistics and analytics for AuraMed.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Patients" value="12,450" change="+15%" icon={Users} color="text-blue-500" bg="bg-blue-50" />
        <StatCard title="Active Doctors" value="342" change="+5%" icon={UserCog} color="text-indigo-500" bg="bg-indigo-50" />
        <StatCard title="Partner Hospitals" value="56" change="+2" icon={Building2} color="text-purple-500" bg="bg-purple-50" />
        <StatCard title="SOS Alerts (Today)" value="12" change="-3" icon={AlertTriangle} color="text-red-500" bg="bg-red-50" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Main Chart Placeholder */}
        <Card className="col-span-1 lg:col-span-4 border shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" /> Daily Active Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full bg-slate-50 dark:bg-zinc-900 rounded-xl flex items-center justify-center border border-dashed border-border">
              <span className="text-muted-foreground font-medium">DAU Chart Visualization</span>
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card className="col-span-1 lg:col-span-3 border shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-500" /> System Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <StatusItem label="API Response Time" value="45ms" status="Optimal" />
            <StatusItem label="Database Load" value="23%" status="Normal" />
            <StatusItem label="Active WebSocket Conns" value="4,203" status="High" />
            
            <div className="pt-4 border-t border-border mt-4">
              <h4 className="text-sm font-bold text-muted-foreground mb-3">Medicine Analytics</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="flex items-center gap-2"><Pill className="h-4 w-4 text-green-500" /> Adherence Rate</span>
                  <span className="font-bold">78.5%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '78.5%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, icon: Icon, color, bg }: any) {
  const isPositive = change.startsWith('+');
  return (
    <Card className="shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className={`${bg} dark:bg-zinc-900 p-3 rounded-xl`}>
            <Icon className={`h-6 w-6 ${color}`} />
          </div>
          <span className={`text-sm font-bold px-2 py-1 rounded-md ${isPositive ? 'text-green-600 bg-green-100 dark:bg-green-900/30' : 'text-red-600 bg-red-100 dark:bg-red-900/30'}`}>
            {change}
          </span>
        </div>
        <div className="mt-4">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-3xl font-bold mt-1">{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
}

function StatusItem({ label, value, status }: any) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold">{value}</span>
        <span className={`text-xs font-bold px-2 py-1 rounded border ${status === 'Optimal' || status === 'Normal' ? 'border-green-200 text-green-600 bg-green-50' : 'border-yellow-200 text-yellow-600 bg-yellow-50'}`}>
          {status}
        </span>
      </div>
    </div>
  );
}
