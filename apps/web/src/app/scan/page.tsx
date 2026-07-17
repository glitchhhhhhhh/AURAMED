"use client";

import { useState, useRef } from "react";
import { Camera, Upload, CheckCircle2, AlertCircle, X, ChevronRight, FileText, Image as ImageIcon, History, Trash2, Edit2, PlayCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ScanStep = "upload" | "scanning" | "results" | "success";

interface ExtractedMedicine {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  duration: string;
  confidence: number;
}

export default function ScanPrescriptionPage() {
  const [step, setStep] = useState<ScanStep>("upload");
  const [progress, setProgress] = useState(0);
  const [medicines, setMedicines] = useState<ExtractedMedicine[]>([]);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      startScanning();
    }
  };

  const startScanning = () => {
    setStep("scanning");
    
    // Simulate image enhancement, cropping, noise removal, OCR Processing
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        
        // Mock OCR result matching Step 5 & 6 requirements
        setMedicines([
          { id: "1", name: "Amlodipine", dosage: "5mg", timing: "Morning • After Food", duration: "30 Days", confidence: 98 },
          { id: "2", name: "Metformin", dosage: "500mg", timing: "Night • After Food", duration: "30 Days", confidence: 85 },
        ]);
        
        setTimeout(() => setStep("results"), 500);
      }
    }, 150);
  };

  const handleSave = () => {
    setStep("success");
  };

  const updateMedicine = (id: string, key: keyof ExtractedMedicine, value: string | number) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, [key]: value } : m));
  };

  const deleteMedicine = (id: string) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-blue-50/30 dark:bg-zinc-950 pb-32">
      <header className="bg-background h-16 flex items-center px-4 shadow-sm sticky top-0 z-10">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="mr-4">
          <X className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold">Scan Prescription</h1>
      </header>

      <main className="p-4 max-w-md mx-auto w-full">
        {step === "upload" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="text-center space-y-2 mt-4">
              <h2 className="text-3xl font-extrabold text-primary">Scan Your Prescription</h2>
              <p className="text-muted-foreground text-lg font-medium leading-tight">
                Upload or capture your doctor's prescription to automatically generate your medicine schedule.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <UploadOption 
                icon={Camera} 
                label="Take Photo" 
                onClick={handleUploadClick} 
                color="text-blue-600 bg-blue-100" 
              />
              <UploadOption 
                icon={ImageIcon} 
                label="Upload Image" 
                onClick={handleUploadClick} 
                color="text-purple-600 bg-purple-100" 
              />
              <UploadOption 
                icon={FileText} 
                label="Upload PDF" 
                onClick={handleUploadClick} 
                color="text-red-600 bg-red-100" 
              />
              <UploadOption 
                icon={History} 
                label="Recent Rx" 
                onClick={() => toast.info("No recent prescriptions found.")} 
                color="text-green-600 bg-green-100" 
              />
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/jpeg, image/png, image/webp, image/heic, application/pdf"
              onChange={handleFileChange}
            />
          </div>
        )}

        {step === "scanning" && (
          <div className="flex flex-col items-center justify-center space-y-8 mt-24 animate-in fade-in">
            <div className="relative w-32 h-32">
              <div className="absolute inset-0 border-8 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 border-8 border-primary rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-primary">
                <span className="text-3xl font-black">{progress}%</span>
              </div>
            </div>
            <div className="text-center space-y-3">
              <h2 className="text-3xl font-bold text-primary">AI Scanning...</h2>
              <p className="text-muted-foreground text-lg font-medium">
                {progress < 30 ? "Enhancing image..." : progress < 60 ? "Extracting text via OCR..." : "Structuring medicine schedule..."}
              </p>
            </div>
            <Progress value={progress} className="w-full h-4 rounded-full" />
            <Button variant="outline" className="mt-8 font-bold text-red-500 border-red-200 hover:bg-red-50" onClick={() => setStep("upload")}>
              Cancel Upload
            </Button>
          </div>
        )}

        {step === "results" && (
          <div className="space-y-6 animate-in slide-in-from-bottom-8">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-2xl flex items-start gap-4 border border-green-200 dark:border-green-800 shadow-sm">
              <div className="bg-green-500 rounded-full p-1 mt-1">
                <CheckCircle2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-green-900 dark:text-green-300">Scan Complete!</h3>
                <p className="text-green-700 dark:text-green-400 text-sm font-medium mt-1">
                  We extracted {medicines.length} medicines. Please verify the details below before saving.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {medicines.map((med) => (
                <MedicineResultCard 
                  key={med.id}
                  med={med}
                  onUpdate={updateMedicine}
                  onDelete={() => deleteMedicine(med.id)}
                />
              ))}
            </div>

            <Button variant="outline" className="w-full h-14 text-lg rounded-xl border-dashed border-2 font-bold" onClick={() => toast.info("Add medicine modal opens here")}>
              + Add Missing Medicine
            </Button>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t z-20">
              <div className="max-w-md mx-auto">
                <Button onClick={handleSave} className="w-full h-16 text-xl font-bold rounded-2xl shadow-xl shadow-primary/20">
                  Confirm & Create Schedule
                </Button>
              </div>
            </div>
          </div>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center justify-center space-y-6 mt-16 animate-in zoom-in duration-500 text-center">
            <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center shadow-inner">
              <CheckCircle2 className="w-20 h-20 text-green-600" />
            </div>
            <h2 className="text-4xl font-extrabold text-zinc-900 dark:text-zinc-50">Success!</h2>
            <div className="text-lg font-medium text-muted-foreground space-y-1">
              <p>Prescription Imported Successfully</p>
              <p>{medicines.length} Medicines Added</p>
              <p>Reminder Schedule Created</p>
            </div>
            
            <div className="w-full space-y-3 pt-8">
              <Button onClick={() => router.push("/dashboard")} className="w-full h-16 text-xl font-bold rounded-2xl shadow-md">
                Go To Dashboard
              </Button>
              <Button onClick={() => setStep("upload")} variant="outline" className="w-full h-16 text-xl font-bold rounded-2xl border-2">
                Scan Another Rx
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function UploadOption({ icon: Icon, label, onClick, color }: any) {
  return (
    <Card className="border-2 border-transparent hover:border-primary/50 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1" onClick={onClick}>
      <CardContent className="flex flex-col items-center justify-center p-6 gap-3">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color}`}>
          <Icon className="h-8 w-8" />
        </div>
        <span className="font-bold text-lg text-center leading-tight">{label}</span>
      </CardContent>
    </Card>
  );
}

function MedicineResultCard({ med, onUpdate, onDelete }: any) {
  const isHighConfidence = med.confidence >= 90;
  
  return (
    <Card className={`border-2 shadow-sm ${isHighConfidence ? 'border-zinc-200 dark:border-zinc-800' : 'border-yellow-400'}`}>
      <CardContent className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <div className="w-full space-y-1">
            <Input 
              value={med.name} 
              onChange={(e) => onUpdate(med.id, 'name', e.target.value)}
              className="text-xl font-bold border-none px-0 h-8 shadow-none focus-visible:ring-0 rounded-none border-b focus-visible:border-primary"
            />
            <div className="flex gap-2">
              <Input 
                value={med.dosage} 
                onChange={(e) => onUpdate(med.id, 'dosage', e.target.value)}
                className="text-lg font-medium text-muted-foreground border-none px-0 h-6 shadow-none focus-visible:ring-0 rounded-none border-b focus-visible:border-primary"
              />
              <Input 
                value={med.duration} 
                onChange={(e) => onUpdate(med.id, 'duration', e.target.value)}
                className="text-lg font-medium text-muted-foreground border-none px-0 h-6 shadow-none focus-visible:ring-0 rounded-none border-b focus-visible:border-primary"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!isHighConfidence && (
              <div className="flex items-center gap-1 text-yellow-700 bg-yellow-100 px-2 py-1 rounded-md text-xs font-bold whitespace-nowrap shrink-0">
                <AlertCircle size={14} /> Low Confidence
              </div>
            )}
            <Button variant="ghost" size="icon" className="text-red-500 shrink-0" onClick={onDelete}>
              <Trash2 size={20} />
            </Button>
          </div>
        </div>
        
        <div className="bg-secondary/50 p-3 rounded-xl flex justify-between items-center">
          <Input 
            value={med.timing} 
            onChange={(e) => onUpdate(med.id, 'timing', e.target.value)}
            className="font-semibold text-lg border-none px-0 h-8 shadow-none focus-visible:ring-0 bg-transparent"
          />
        </div>

        <div className="flex items-center gap-2 pt-2 border-t">
          <Button variant="ghost" className="h-10 text-primary font-bold flex-1" onClick={() => toast.info("Opening AI Explanation...")}>
            <PlayCircle size={18} className="mr-2" /> What is this?
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
