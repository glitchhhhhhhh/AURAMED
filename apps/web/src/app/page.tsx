"use client";

import { HeartPulse, ArrowRight, ShieldCheck, Activity, Users, Brain, Stethoscope, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 selection:bg-primary/20">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
            <HeartPulse size={28} className="text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">AuraMed</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-semibold text-zinc-600 dark:text-zinc-300">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#ai" className="hover:text-primary transition-colors">AI Engine</Link>
          <Link href="/admin/dashboard" className="hover:text-primary transition-colors flex items-center gap-1">Portals <ArrowUpRight size={16}/></Link>
        </div>
        <Button onClick={() => router.push("/login")} className="rounded-full px-8 shadow-md font-bold">
          Login
        </Button>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 font-semibold text-sm mb-8 border border-blue-100 dark:border-blue-900">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
          </span>
          AuraMed Version 1.0 is Live
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-8 leading-tight max-w-5xl mx-auto">
          The Intelligent Healthcare Companion for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Senior Citizens.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
          Bridging the gap between elderly patients, their families, and doctors using state-of-the-art AI, accessible design, and real-time monitoring.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            onClick={() => router.push("/login")} 
            size="lg" 
            className="h-14 px-8 text-lg rounded-full w-full sm:w-auto shadow-xl shadow-primary/20 group"
          >
            Experience Patient App <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            onClick={() => router.push("/doctor/dashboard")} 
            variant="outline" 
            size="lg" 
            className="h-14 px-8 text-lg rounded-full w-full sm:w-auto border-2 hover:bg-zinc-50"
          >
            View Doctor Portal
          </Button>
        </div>

        {/* Feature Grid */}
        <div id="features" className="grid md:grid-cols-3 gap-8 mt-32 text-left">
          <FeatureCard 
            icon={Brain}
            title="AI Voice Assistant"
            description="Native language processing to remind, educate, and assist elderly patients purely through voice."
            color="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
          />
          <FeatureCard 
            icon={ShieldCheck}
            title="Smart SOS Emergency"
            description="One-tap life-saving alerts connecting patients immediately to family, caregivers, and doctors."
            color="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
          />
          <FeatureCard 
            icon={Activity}
            title="Real-time Adherence"
            description="Advanced analytics for families and doctors to monitor medication and biometric adherence."
            color="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          />
        </div>

        {/* Portals Section */}
        <div className="mt-32 border-t pt-24 border-zinc-100 dark:border-zinc-900">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">A Unified Ecosystem</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <PortalButton title="Family Portal" icon={Users} href="/family/dashboard" />
            <PortalButton title="Caregiver Dashboard" icon={Activity} href="/caregiver/dashboard" />
            <PortalButton title="Doctor Network" icon={Stethoscope} href="/doctor/dashboard" />
            <PortalButton title="System Admin" icon={ShieldCheck} href="/admin/dashboard" />
          </div>
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, color }: any) {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className={`p-4 inline-block rounded-2xl mb-6 ${color}`}>
        <Icon size={32} />
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium leading-relaxed">{description}</p>
    </div>
  );
}

function PortalButton({ title, icon: Icon, href }: any) {
  const router = useRouter();
  return (
    <button 
      onClick={() => router.push(href)}
      className="flex items-center gap-3 px-6 py-4 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 hover:border-primary hover:text-primary transition-colors font-bold text-lg bg-white dark:bg-zinc-950 shadow-sm hover:shadow-md"
    >
      <Icon size={24} /> {title}
    </button>
  );
}
