"use client";

import { Crown, CheckCircle2, X, ChevronRight, Star, Shield, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function PlansPage() {
  const router = useRouter();

  const handleUpgrade = (plan: string) => {
    toast.info(`Payment integration for ${plan} is coming soon!`);
  };

  return (
    <div className="min-h-screen bg-secondary/20 pb-24">
      {/* Header */}
      <header className="bg-background h-16 flex items-center px-4 shadow-sm sticky top-0 z-50">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="mr-4">
          <X className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold">AuraMed Plans</h1>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-12 mt-6">
        {/* Hero Section */}
        <section className="text-center space-y-4 px-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-full font-bold text-sm mb-2">
            <Crown size={16} /> Premium Healthcare
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Choose the Right AuraMed Plan</h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Affordable healthcare assistance for every family. Unlock powerful AI features for complete peace of mind.
          </p>
        </section>

        {/* Pricing Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-8">
          {/* Plan 1: Basic */}
          <Card className="flex flex-col border-2 shadow-sm relative">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">AuraMed Basic</CardTitle>
              <p className="text-muted-foreground font-medium">Free forever</p>
              <div className="mt-4 text-4xl font-black">₹0<span className="text-lg text-muted-foreground font-medium">/mo</span></div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between space-y-6">
              <ul className="space-y-3">
                <FeatureItem text="Medicine reminders" />
                <FeatureItem text="Health logs" />
                <FeatureItem text="Prescription scanning" />
                <FeatureItem text="Basic OCR" />
                <FeatureItem text="Doctor appointments" />
                <FeatureItem text="Health dashboard" />
                <FeatureItem text="Emergency SOS" />
                <FeatureItem text="Medical QR card" />
                <FeatureItem text="Language support" />
              </ul>
              <Button variant="outline" className="w-full h-12 text-lg font-bold rounded-xl" disabled>
                Current Plan
              </Button>
            </CardContent>
          </Card>

          {/* Plan 2: Plus */}
          <Card className="flex flex-col border-2 border-primary shadow-xl relative scale-100 md:scale-105 z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-md">
              <Star size={14} fill="currentColor" /> Most Popular
            </div>
            <CardHeader className="bg-primary/5 rounded-t-xl">
              <CardTitle className="text-2xl font-bold text-primary">AuraMed Plus</CardTitle>
              <p className="text-muted-foreground font-medium">For families</p>
              <div className="mt-4 text-4xl font-black">₹199<span className="text-lg text-muted-foreground font-medium">/mo</span></div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between space-y-6 pt-6">
              <ul className="space-y-3">
                <FeatureItem text="Everything in Basic, plus:" highlight />
                <FeatureItem text="Unlimited prescription scans" />
                <FeatureItem text="Advanced AI medicine explanations" />
                <FeatureItem text="AI weekly health summaries" />
                <FeatureItem text="Voice assistant" />
                <FeatureItem text="Family dashboard" />
                <FeatureItem text="Priority notifications" />
                <FeatureItem text="Cloud backup" />
                <FeatureItem text="Medicine adherence analytics" />
                <FeatureItem text="Advanced reports" />
              </ul>
              <Button className="w-full h-12 text-lg font-bold rounded-xl shadow-lg" onClick={() => handleUpgrade('AuraMed Plus')}>
                Upgrade to Plus
              </Button>
            </CardContent>
          </Card>

          {/* Plan 3: Premium */}
          <Card className="flex flex-col border-2 shadow-sm relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
              Best Value
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-bold">AuraMed Premium</CardTitle>
              <p className="text-muted-foreground font-medium">Chronic care & monitoring</p>
              <div className="mt-4 text-4xl font-black">₹499<span className="text-lg text-muted-foreground font-medium">/mo</span></div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between space-y-6">
              <ul className="space-y-3">
                <FeatureItem text="Everything in Plus, plus:" highlight />
                <FeatureItem text="Unlimited family members" />
                <FeatureItem text="Unlimited caregivers" />
                <FeatureItem text="Doctor collaboration tools" />
                <FeatureItem text="Priority AI processing" />
                <FeatureItem text="Advanced analytics" />
                <FeatureItem text="Early access to new AI features" />
                <FeatureItem text="Dedicated support" />
                <FeatureItem text="Export medical reports" />
                <FeatureItem text="Future wearable integration" />
              </ul>
              <Button variant="outline" className="w-full h-12 text-lg font-bold rounded-xl border-2" onClick={() => handleUpgrade('AuraMed Premium')}>
                Contact Sales
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Feature Comparison Table (Desktop Only) */}
        <section className="hidden md:block bg-card rounded-2xl shadow-sm border p-8 space-y-8">
          <h3 className="text-2xl font-bold text-center">Compare All Features</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-4 border-b font-bold text-lg">Feature</th>
                  <th className="p-4 border-b font-bold text-lg text-center">Basic</th>
                  <th className="p-4 border-b font-bold text-lg text-center text-primary">Plus</th>
                  <th className="p-4 border-b font-bold text-lg text-center text-purple-600">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <TableRow feature="Prescription OCR" basic="Basic" plus="Unlimited" premium="Priority" />
                <TableRow feature="Medicine Reminder" basic={<Check />} plus={<Check />} premium={<Check />} />
                <TableRow feature="Health Logs" basic={<Check />} plus={<Check />} premium={<Check />} />
                <TableRow feature="Emergency SOS" basic={<Check />} plus={<Check />} premium={<Check />} />
                <TableRow feature="Doctor Portal" basic={<Check />} plus={<Check />} premium={<Check />} />
                <TableRow feature="Family Access" basic="1 Member" plus="3 Members" premium="Unlimited" />
                <TableRow feature="Voice Assistant" basic={<Xmark />} plus={<Check />} premium={<Check />} />
                <TableRow feature="AI Health Summary" basic={<Xmark />} plus={<Check />} premium={<Check />} />
                <TableRow feature="Cloud Backup" basic={<Xmark />} plus={<Check />} premium={<Check />} />
                <TableRow feature="Priority Support" basic={<Xmark />} plus={<Xmark />} premium={<Check />} />
              </tbody>
            </table>
          </div>
        </section>

        {/* Business Model Section */}
        <section className="bg-primary/5 rounded-2xl p-6 md:p-10 space-y-4 border border-primary/10">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="text-primary h-8 w-8" />
            <h3 className="text-2xl font-bold">Our Commitment & Business Model</h3>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            AuraMed is committed to providing essential healthcare tools for free to ensure every senior citizen has access to basic medical assistance. To sustain our platform and fund advanced AI research, we rely on:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <BusinessCard title="Premium Subscriptions" desc="Advanced features for families needing comprehensive care." />
            <BusinessCard title="Hospital Partnerships" desc="B2B solutions integrating AuraMed with hospital systems." />
            <BusinessCard title="Corporate Wellness" desc="Employee benefits programs covering elderly parents." />
            <BusinessCard title="Future Pharmacy Integrations" desc="Seamless 1-click medicine refills directly through the app." />
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-6">
          <h3 className="text-3xl font-bold text-center">Frequently Asked Questions</h3>
          <Accordion className="w-full bg-card rounded-2xl border px-6">
            <FAQItem question="Is the free plan permanent?" answer="Yes, AuraMed Basic will always be free. We believe essential healthcare tools should be accessible to everyone without cost barriers." />
            <FAQItem question="Can I cancel anytime?" answer="Absolutely. There are no lock-in contracts. You can downgrade or cancel your subscription at any time from your account settings." />
            <FAQItem question="Will my data remain secure?" answer="We use bank-level encryption and comply with global healthcare data privacy standards. Your medical data is strictly confidential and never sold to third parties." />
            <FAQItem question="Can families share one account?" answer="Each family member should have their own profile. With the AuraMed Plus plan, you can link up to 3 family accounts to a central dashboard." />
            <FAQItem question="Can doctors use AuraMed?" answer="Yes! We provide a dedicated Doctor Portal that allows physicians to monitor their patients' health logs and medicine adherence remotely." />
          </Accordion>
        </section>
      </main>
    </div>
  );
}

function FeatureItem({ text, highlight = false }: { text: string, highlight?: boolean }) {
  return (
    <li className={`flex items-start gap-2 ${highlight ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>
      <CheckCircle2 size={20} className={`shrink-0 mt-0.5 ${highlight ? 'text-primary' : 'text-green-500'}`} />
      <span className="leading-tight">{text}</span>
    </li>
  );
}

function TableRow({ feature, basic, plus, premium }: any) {
  return (
    <tr className="hover:bg-muted/50 transition-colors">
      <td className="p-4 font-medium">{feature}</td>
      <td className="p-4 text-center text-muted-foreground">{basic}</td>
      <td className="p-4 text-center font-bold text-primary">{plus}</td>
      <td className="p-4 text-center font-bold text-purple-600">{premium}</td>
    </tr>
  );
}

const Check = () => <CheckCircle2 className="mx-auto text-green-500" size={24} />;
const Xmark = () => <div className="mx-auto text-muted-foreground/30 font-bold">-</div>;

function BusinessCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="bg-background p-4 rounded-xl shadow-sm border flex flex-col justify-center">
      <h4 className="font-bold text-lg mb-1">{title}</h4>
      <p className="text-muted-foreground text-sm">{desc}</p>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  return (
    <AccordionItem value={question}>
      <AccordionTrigger className="text-left font-bold text-lg">{question}</AccordionTrigger>
      <AccordionContent className="text-base text-muted-foreground leading-relaxed">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
