"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, Type, Volume2, Contrast, LogOut, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUserStore } from "@/store/useUserStore";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { preferences, updatePreferences, logout } = useUserStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (!mounted) return null;

  return (
    <div className="p-4 max-w-md mx-auto space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-4 text-white shadow-lg flex items-center justify-between cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02]" onClick={() => router.push("/plans")}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">Explore Plans</h2>
            <div className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">New</div>
          </div>
          <p className="text-purple-100 text-sm font-medium">Unlock premium healthcare features</p>
        </div>
        <div className="bg-white/10 p-3 rounded-full">
          <ChevronRight size={24} className="text-white" />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold px-2">Accessibility</h2>
        <Card>
          <CardContent className="p-0">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Type className="text-primary" />
                <span className="text-lg font-medium">Text Size</span>
              </div>
              <Select 
                value={preferences.fontSize} 
                onValueChange={(val: any) => updatePreferences({ fontSize: val })}
              >
                <SelectTrigger className="w-32 h-10">
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                  <SelectItem value="extra-large">Extra Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                {theme === "dark" ? <Moon className="text-primary" /> : <Sun className="text-primary" />}
                <span className="text-lg font-medium">Dark Mode</span>
              </div>
              <Switch 
                checked={theme === "dark"} 
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                className="scale-125"
              />
            </div>

            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Contrast className="text-primary" />
                <span className="text-lg font-medium">High Contrast</span>
              </div>
              <Switch 
                checked={preferences.highContrast} 
                onCheckedChange={(checked) => updatePreferences({ highContrast: checked })}
                className="scale-125"
              />
            </div>

            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Volume2 className="text-primary" />
                <span className="text-lg font-medium">Voice Navigation</span>
              </div>
              <Switch 
                checked={preferences.voiceNavigation} 
                onCheckedChange={(checked) => {
                  updatePreferences({ voiceNavigation: checked });
                  if (checked) toast("Voice navigation enabled");
                }}
                className="scale-125"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold px-2">Account</h2>
        <Card>
          <CardContent className="p-0">
            <SettingsItem title="Personal Information" />
            <SettingsItem title="Linked Family Members" />
            <SettingsItem title="Language Preference" />
            <SettingsItem title="Privacy & Security" />
          </CardContent>
        </Card>
      </div>

      <Button 
        variant="destructive" 
        className="w-full h-14 text-lg rounded-xl flex items-center justify-center gap-2 mt-8"
        onClick={handleLogout}
      >
        <LogOut />
        Sign Out
      </Button>
    </div>
  );
}

function SettingsItem({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border last:border-0 hover:bg-secondary/50 cursor-pointer transition-colors">
      <span className="text-lg font-medium">{title}</span>
      <ChevronRight className="text-muted-foreground" />
    </div>
  );
}
