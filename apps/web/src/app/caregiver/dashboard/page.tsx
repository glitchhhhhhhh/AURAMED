"use client";

import { CheckCircle, Clock, CheckSquare, ListTodo, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CaregiverDashboard() {
  return (
    <div className="p-4 max-w-md mx-auto space-y-6 pt-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Caregiver Hub</h1>
          <p className="text-muted-foreground font-medium">Hello, Nurse Anita</p>
        </div>
        <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
          <span className="text-xl font-bold text-green-700 dark:text-green-300">3</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-4 text-center space-y-2">
            <ListTodo className="h-8 w-8 mx-auto text-primary" />
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs font-bold text-muted-foreground uppercase">Tasks Today</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/50">
          <CardContent className="p-4 text-center space-y-2">
            <CheckCircle className="h-8 w-8 mx-auto text-green-600 dark:text-green-400" />
            <div className="text-2xl font-bold text-green-700 dark:text-green-400">8</div>
            <p className="text-xs font-bold text-green-700/70 dark:text-green-400/70 uppercase">Completed</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <AlertCircle className="text-orange-500" /> Pending Tasks
        </h2>
        <div className="space-y-4">
          <TaskItem 
            patient="Narendra Sharma" 
            task="Administer Metformin 500mg" 
            time="02:00 PM" 
            type="Medicine" 
            overdue 
          />
          <TaskItem 
            patient="Kavita Desai" 
            task="Check Blood Pressure" 
            time="04:00 PM" 
            type="Health Check" 
          />
          <TaskItem 
            patient="Ramesh Gupta" 
            task="Evening Walk (15 mins)" 
            time="05:30 PM" 
            type="Activity" 
          />
        </div>
      </div>
    </div>
  );
}

function TaskItem({ patient, task, time, type, overdue }: any) {
  return (
    <Card className={overdue ? "border-orange-300 dark:border-orange-800" : ""}>
      <CardContent className="p-4 flex gap-4">
        <div className="pt-1 shrink-0">
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-2">
            <CheckSquare className="h-4 w-4 text-muted-foreground opacity-50" />
          </Button>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg leading-tight">{task}</h3>
            <span className={`text-xs font-bold px-2 py-1 rounded-md ${overdue ? 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300' : 'bg-secondary text-secondary-foreground'}`}>
              {time}
            </span>
          </div>
          <p className="text-sm font-medium mt-1 text-primary/80">{patient}</p>
          <p className="text-xs text-muted-foreground mt-2">{type}</p>
        </div>
      </CardContent>
    </Card>
  );
}
