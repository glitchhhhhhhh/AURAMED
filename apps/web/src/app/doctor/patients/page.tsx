"use client";

import { useState } from "react";
import { Search, Filter, MoreVertical, Eye, FileEdit, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const patients = [
  { id: "1", name: "Narendra Sharma", age: 72, gender: "Male", condition: "Hypertension, Type 2 Diabetes", adherence: 85, lastVisit: "2 days ago", risk: "Low" },
  { id: "2", name: "Ramesh Gupta", age: 68, gender: "Male", condition: "Post-Stroke Recovery", adherence: 42, lastVisit: "1 week ago", risk: "High" },
  { id: "3", name: "Kavita Desai", age: 75, gender: "Female", condition: "Osteoarthritis, Mild Dementia", adherence: 60, lastVisit: "3 days ago", risk: "Medium" },
  { id: "4", name: "Suresh Patel", age: 81, gender: "Male", condition: "Heart Failure (CHF)", adherence: 92, lastVisit: "1 month ago", risk: "Low" },
];

export default function DoctorPatientsPage() {
  const [search, setSearch] = useState("");

  const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Patient Directory</h2>
          <p className="text-muted-foreground mt-1">Manage and monitor all your registered patients.</p>
        </div>
        <div className="flex w-full sm:w-auto items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search patients..." 
              className="pl-9 h-10" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 shrink-0">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredPatients.map(patient => (
          <Card key={patient.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <Avatar className="h-16 w-16 shadow-sm border">
                <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                  {patient.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold">{patient.name}</h3>
                  <Badge variant={patient.risk === 'High' ? 'destructive' : patient.risk === 'Medium' ? 'default' : 'secondary'} className={patient.risk === 'Medium' ? 'bg-yellow-500 hover:bg-yellow-600' : ''}>
                    {patient.risk} Risk
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground font-medium">
                  {patient.age} yrs • {patient.gender}
                </p>
                <p className="text-sm font-semibold text-primary/80 mt-1">
                  {patient.condition}
                </p>
              </div>

              <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 sm:gap-1">
                <div className="flex flex-col sm:items-end">
                  <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Adherence</span>
                  <span className={`text-xl font-bold ${patient.adherence < 50 ? 'text-red-500' : patient.adherence < 80 ? 'text-yellow-500' : 'text-green-500'}`}>
                    {patient.adherence}%
                  </span>
                </div>
                <span className="text-xs text-muted-foreground hidden sm:block">
                  Last visit: {patient.lastVisit}
                </span>
                
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="hidden sm:flex">
                    <Eye className="mr-2 h-4 w-4" /> View Details
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    } />
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="sm:hidden"><Eye className="mr-2 h-4 w-4" /> View Details</DropdownMenuItem>
                      <DropdownMenuItem><FileEdit className="mr-2 h-4 w-4" /> Edit Prescription</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">Send SOS Alert</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredPatients.length === 0 && (
          <div className="text-center p-12 bg-secondary/30 rounded-xl border-2 border-dashed border-border">
            <Users className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-4" />
            <h3 className="text-xl font-bold text-muted-foreground">No patients found</h3>
          </div>
        )}
      </div>
    </div>
  );
}
