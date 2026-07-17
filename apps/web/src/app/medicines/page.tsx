"use client";

import { Pill, Plus, Search, Info, Trash2, PauseCircle, PlayCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { useMedicineStore } from "@/store/useMedicineStore";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const initialDummyMeds = [
  { id: "1", name: "Metformin", strength: "500mg", dosage: "1 Tablet", instructions: "After Lunch & Dinner", times: ["14:00", "20:00"], color: "bg-red-500", active: true },
  { id: "2", name: "Amlodipine", strength: "5mg", dosage: "1 Tablet", instructions: "After Breakfast", times: ["09:00"], color: "bg-blue-500", active: true },
  { id: "3", name: "Atorvastatin", strength: "10mg", dosage: "1 Tablet", instructions: "Before Bed", times: ["22:00"], color: "bg-green-500", active: false },
];

export default function MedicinesPage() {
  const router = useRouter();
  const { medicines, setMedicines } = useMedicineStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Populate dummy data if empty for demo
    if (medicines.length === 0) {
      setMedicines(initialDummyMeds as any);
    }
  }, [medicines, setMedicines]);

  const filteredMeds = medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
  const activeMeds = filteredMeds.filter(m => (m as any).active !== false);
  const inactiveMeds = filteredMeds.filter(m => (m as any).active === false);

  const toggleMedStatus = (id: string, currentStatus: boolean) => {
    // In real app, call useMedicineStore.updateMedicine
    toast.success(`Medicine ${currentStatus ? 'paused' : 'resumed'}!`);
  };

  const deleteMed = (id: string) => {
    toast.success("Medicine removed");
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Medicines</h1>
        <Button size="icon" className="rounded-full h-12 w-12 shadow-md" onClick={() => router.push("/scan")}>
          <Plus size={24} />
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-4 text-muted-foreground" size={20} />
        <Input 
          placeholder="Search medicines..." 
          className="h-14 pl-12 text-lg rounded-2xl bg-secondary/50 border-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-14">
          <TabsTrigger value="active" className="text-lg">Active ({activeMeds.length})</TabsTrigger>
          <TabsTrigger value="paused" className="text-lg">Paused ({inactiveMeds.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="mt-6 space-y-4">
          {activeMeds.map(med => (
            <MedicineCard key={med.id} med={med} onToggle={() => toggleMedStatus(med.id, true)} onDelete={() => deleteMed(med.id)} />
          ))}
          {activeMeds.length === 0 && (
            <div className="text-center p-8 text-muted-foreground">
              <Pill className="mx-auto h-12 w-12 opacity-20 mb-4" />
              <p className="text-lg">No active medicines found.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="paused" className="mt-6 space-y-4">
          {inactiveMeds.map(med => (
            <MedicineCard key={med.id} med={med} onToggle={() => toggleMedStatus(med.id, false)} onDelete={() => deleteMed(med.id)} inactive />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MedicineCard({ med, onToggle, onDelete, inactive = false }: any) {
  return (
    <Card className={inactive ? "opacity-60" : ""}>
      <CardContent className="p-0">
        <div className="flex">
          {/* Color strip */}
          <div className={`w-3 rounded-l-xl ${med.color || "bg-primary"}`}></div>
          <div className="p-4 flex-1">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold">{med.name}</h3>
                <p className="text-lg font-medium">{med.strength} • {med.dosage}</p>
              </div>
              <Dialog>
                <DialogTrigger render={<Button variant="ghost" size="icon" className="text-blue-500 rounded-full h-10 w-10 bg-blue-50 dark:bg-blue-900/20" />}>
                  <Info size={20} />
                </DialogTrigger>
                <DialogContent className="rounded-3xl p-6 w-[90%] max-w-sm">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">{med.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 my-4">
                    <p className="text-lg"><strong>Why you take this:</strong> Blood Pressure Management</p>
                    <p className="text-lg"><strong>How it works:</strong> Relaxes blood vessels so blood can flow more easily.</p>
                    <p className="text-lg"><strong>Warning:</strong> Do not take with grapefruit juice.</p>
                  </div>
                  <DialogFooter>
                    <Button 
                      className="w-full h-14 text-lg rounded-xl flex items-center gap-2"
                      onClick={() => window.location.href = '/explain'}
                    >
                      <Info size={20} /> Ask Aura to Explain
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            
            <p className="mt-2 text-muted-foreground font-medium">{med.instructions}</p>
            
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-secondary">
              <div className="flex gap-2">
                {med.times.map((t: string) => (
                  <span key={t} className="bg-secondary px-3 py-1 rounded-md text-sm font-bold">{t}</span>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={onToggle} className={inactive ? "text-green-500" : "text-yellow-500"}>
                  {inactive ? <PlayCircle size={24} /> : <PauseCircle size={24} />}
                </Button>
                <Button variant="ghost" size="icon" onClick={onDelete} className="text-red-500">
                  <Trash2 size={24} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
