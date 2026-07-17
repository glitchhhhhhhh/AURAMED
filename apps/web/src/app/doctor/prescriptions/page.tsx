"use client";

import { useState } from "react";
import { Plus, Search, FileText, Download, Printer, Share2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const prescriptions = [
  { id: "RX-1042", patient: "Narendra Sharma", date: "2026-07-15", status: "Active", medicines: 3 },
  { id: "RX-1041", patient: "Ramesh Gupta", date: "2026-07-10", status: "Active", medicines: 5 },
  { id: "RX-1040", patient: "Kavita Desai", date: "2026-06-25", status: "Expired", medicines: 2 },
];

export default function DoctorPrescriptionsPage() {
  const [search, setSearch] = useState("");

  const filtered = prescriptions.filter(p => 
    p.patient.toLowerCase().includes(search.toLowerCase()) || 
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Prescriptions</h2>
          <p className="text-muted-foreground mt-1">Manage and issue digital prescriptions.</p>
        </div>
        <div className="flex w-full sm:w-auto items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by ID or Patient..." 
              className="pl-9 h-10" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button className="shrink-0 h-10">
            <Plus className="mr-2 h-4 w-4" /> New Prescription
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map(rx => (
          <Card key={rx.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <div className="bg-primary/10 p-4 rounded-xl shrink-0">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              
              <div className="flex-1 space-y-1 w-full">
                <div className="flex items-center justify-between sm:justify-start gap-3">
                  <h3 className="text-xl font-bold">{rx.patient}</h3>
                  <Badge variant={rx.status === 'Active' ? 'default' : 'secondary'} className={rx.status === 'Active' ? 'bg-green-500 hover:bg-green-600' : ''}>
                    {rx.status}
                  </Badge>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-muted-foreground font-medium">
                  <span>ID: {rx.id}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>Date: {rx.date}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>{rx.medicines} Medicines</span>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-0 border-border">
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" /> PDF
                </Button>
                <Button variant="outline" size="sm" className="hidden sm:flex">
                  <Printer className="mr-2 h-4 w-4" /> Print
                </Button>
                <Button variant="outline" size="icon" className="shrink-0">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="text-center p-12 bg-secondary/30 rounded-xl border-2 border-dashed border-border">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-4" />
            <h3 className="text-xl font-bold text-muted-foreground">No prescriptions found</h3>
          </div>
        )}
      </div>
    </div>
  );
}
