"use client";

import { useState } from "react";
import { Plus, HeartPulse, Droplet, Activity, Thermometer, Moon, Scale } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const healthParams = [
  { id: "bp", name: "Blood Pressure", icon: HeartPulse, color: "text-red-500", unit: "mmHg", current: "120/80" },
  { id: "sugar", name: "Blood Sugar", icon: Activity, color: "text-blue-500", unit: "mg/dL", current: "95" },
  { id: "water", name: "Water Intake", icon: Droplet, color: "text-cyan-500", unit: "Glasses", current: "4" },
  { id: "weight", name: "Weight", icon: Scale, color: "text-purple-500", unit: "kg", current: "65.5" },
  { id: "sleep", name: "Sleep", icon: Moon, color: "text-indigo-500", unit: "Hours", current: "7.5" },
  { id: "temp", name: "Temperature", icon: Thermometer, color: "text-orange-500", unit: "°F", current: "98.6" },
];

export default function HealthLogsPage() {
  const [selectedParam, setSelectedParam] = useState(healthParams[0]);
  const [value, setValue] = useState("");

  const handleSave = () => {
    toast.success(`${selectedParam.name} logged successfully!`);
    setValue("");
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Health Logs</h1>
      </div>

      <Tabs defaultValue="today" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-14">
          <TabsTrigger value="today" className="text-lg">Today</TabsTrigger>
          <TabsTrigger value="history" className="text-lg">History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="today" className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {healthParams.map((param) => {
              const Icon = param.icon;
              return (
                <Sheet key={param.id}>
                  <SheetTrigger className="w-full text-left">
                    <Card className="cursor-pointer hover:bg-secondary/50 transition-colors" onClick={() => setSelectedParam(param)}>
                      <CardContent className="p-4 flex flex-col items-center gap-3 text-center">
                        <div className={`p-3 rounded-full bg-secondary ${param.color}`}>
                          <Icon size={32} />
                        </div>
                        <div>
                          <p className="font-semibold">{param.name}</p>
                          <p className="text-sm text-muted-foreground">{param.current} {param.unit}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="h-[60vh] rounded-t-3xl">
                    <SheetHeader>
                      <SheetTitle className="text-2xl text-center mb-6">Log {selectedParam.name}</SheetTitle>
                    </SheetHeader>
                    <div className="space-y-8 px-2">
                      <div className="flex justify-center">
                        <div className={`p-6 rounded-full bg-secondary ${selectedParam.color}`}>
                          <Icon size={48} />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <Label className="text-xl text-center block">Enter Value ({selectedParam.unit})</Label>
                        <Input 
                          type="text" 
                          inputMode="numeric" 
                          className="h-20 text-4xl text-center font-bold rounded-2xl" 
                          placeholder="0"
                          value={value}
                          onChange={(e) => setValue(e.target.value)}
                        />
                      </div>
                      <Button className="w-full h-16 text-xl rounded-xl" onClick={handleSave}>
                        Save Log
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              );
            })}
          </div>
        </TabsContent>
        
        <TabsContent value="history" className="mt-6">
          <Card>
            <CardContent className="p-8 text-center space-y-4">
              <Activity className="h-16 w-16 mx-auto text-muted-foreground opacity-50" />
              <h3 className="text-xl font-semibold">Weekly Report Ready</h3>
              <p className="text-muted-foreground text-lg">Your AI-generated health summary for last week is available.</p>
              <Button variant="outline" className="w-full h-12 text-lg">View Report</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
