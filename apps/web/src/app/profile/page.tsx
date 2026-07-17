"use client";

import { QrCode, User, Heart, AlertTriangle, Phone, Stethoscope, ChevronRight, Crown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import QRCode from "react-qr-code";
import { useUserStore } from "@/store/useUserStore";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { user } = useUserStore();
  const router = useRouter();

  return (
    <div className="p-4 max-w-md mx-auto space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Profile</h1>
      </div>

      <Card className="border-none shadow-sm bg-gradient-to-br from-primary/10 to-primary/5">
        <CardContent className="p-6 flex items-center gap-6">
          <Avatar className="h-24 w-24 border-4 border-background shadow-md">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>NS</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl font-bold">{user?.name || "Narendra Sharma"}</h2>
            <p className="text-lg text-muted-foreground font-medium">Age: 72 • O+ Blood</p>
            <Button variant="link" className="p-0 h-auto text-primary text-lg">Edit Profile</Button>
          </div>
        </CardContent>
      </Card>

      {/* Explore Plans Premium Banner */}
      <div 
        className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-4 text-white shadow-lg flex items-center justify-between cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02]" 
        onClick={() => router.push("/plans")}
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">Explore Plans</h2>
            <div className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Crown size={12} /> Premium
            </div>
          </div>
          <p className="text-purple-100 text-sm font-medium">Unlock powerful healthcare features</p>
        </div>
        <div className="bg-white/10 p-3 rounded-full">
          <ChevronRight size={24} className="text-white" />
        </div>
      </div>

      <Dialog>
        <DialogTrigger render={
          <Button className="w-full h-20 text-xl rounded-2xl bg-primary shadow-lg flex items-center gap-4 hover:bg-primary/90">
            <QrCode size={32} />
            Show Medical QR Card
          </Button>
        } />
        <DialogContent className="rounded-3xl p-8 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">Emergency Medical Card</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-6 my-4">
            <div className="bg-white p-4 rounded-xl">
              <QRCode value="https://auramed.health/emergency/ns-12345" size={200} />
            </div>
            <p className="text-center text-lg font-medium text-muted-foreground">
              Scan this code in case of emergency to view medical history and contacts.
            </p>
            <Button variant="outline" className="w-full h-12 text-lg rounded-xl">Save to Phone</Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="space-y-4">
        <ProfileSection 
          icon={Heart} 
          title="Health Conditions" 
          items={["Type 2 Diabetes", "Hypertension"]} 
          color="text-red-500 bg-red-100 dark:bg-red-900/30" 
        />
        <ProfileSection 
          icon={AlertTriangle} 
          title="Allergies" 
          items={["Penicillin", "Peanuts"]} 
          color="text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30" 
        />
        <ProfileSection 
          icon={Phone} 
          title="Emergency Contacts" 
          items={["Rahul Sharma (Son) - 9876543210"]} 
          color="text-green-500 bg-green-100 dark:bg-green-900/30" 
        />
        <ProfileSection 
          icon={Stethoscope} 
          title="My Doctors" 
          items={["Dr. Verma (Cardiology)"]} 
          color="text-blue-500 bg-blue-100 dark:bg-blue-900/30" 
        />
      </div>
    </div>
  );
}

function ProfileSection({ icon: Icon, title, items, color }: any) {
  return (
    <Card className="hover:bg-secondary/20 transition-colors cursor-pointer">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-full ${color}`}>
            <Icon size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-muted-foreground font-medium truncate max-w-[200px]">
              {items.join(", ")}
            </p>
          </div>
        </div>
        <ChevronRight className="text-muted-foreground" size={24} />
      </CardContent>
    </Card>
  );
}
