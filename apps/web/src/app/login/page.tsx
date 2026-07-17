"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HeartPulse, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const { isAuthenticated, login } = useUserStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  useEffect(() => {
    setMounted(true);
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  if (!mounted || isAuthenticated) return null;

  const handleSendOtp = () => {
    if (phone.length < 10) {
      toast.error("Please enter a valid phone number");
      return;
    }
    toast.success("OTP sent successfully!");
    setStep("otp");
  };

  const handleVerifyOtp = () => {
    if (otp.length < 4) {
      toast.error("Please enter valid OTP");
      return;
    }
    login({ id: "1", name: "Narendra Sharma", phone });
    toast.success("Welcome to AuraMed!");
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 p-6 items-center justify-center">
      <div className="w-full max-w-md space-y-10">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="bg-primary p-5 rounded-full shadow-lg shadow-primary/20">
            <HeartPulse size={48} className="text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-primary text-center">AuraMed</h1>
          <p className="text-xl text-center text-muted-foreground font-medium">
            Your Personal Health Companion
          </p>
        </div>

        <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-zinc-100 dark:border-zinc-800 space-y-6">
          {step === "phone" ? (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Welcome Back</h2>
              <div className="space-y-3">
                <Label className="text-lg text-muted-foreground">Mobile Number</Label>
                <div className="flex text-lg h-14">
                  <div className="flex items-center justify-center px-4 bg-secondary/50 rounded-l-xl border-r-0 border font-bold">
                    +91
                  </div>
                  <Input 
                    type="tel" 
                    placeholder="98765 43210" 
                    className="h-14 rounded-l-none rounded-r-xl text-xl font-bold bg-white dark:bg-zinc-950"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={10}
                  />
                </div>
              </div>
              <Button 
                className="w-full h-14 text-xl rounded-xl shadow-md font-bold"
                onClick={handleSendOtp}
              >
                Continue <ArrowRight className="ml-2" />
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Verify Identity</h2>
              <p className="text-center text-muted-foreground">OTP sent to +91 {phone}</p>
              <div className="space-y-3">
                <Label className="text-lg">One Time Password</Label>
                <Input 
                  type="number" 
                  placeholder="----" 
                  className="h-16 rounded-xl text-3xl tracking-widest text-center font-bold"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={4}
                />
              </div>
              <Button 
                className="w-full h-14 text-xl rounded-xl shadow-md font-bold"
                onClick={handleVerifyOtp}
              >
                Verify & Login
              </Button>
              <div className="text-center">
                <Button variant="link" onClick={() => setStep("phone")}>
                  Change Mobile Number
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
