"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mic, ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const chatFlow = [
    { text: "Namaste! I am Aura, your personal health companion.", type: "bot" },
    { text: "What should I call you?", type: "bot", inputRequired: true },
    { text: "How old are you?", type: "bot", inputRequired: true, typeInput: "number" },
    { text: "Do you have any existing health conditions like Diabetes or Blood Pressure?", type: "bot", inputRequired: true },
    { text: "Thank you! I have set up your profile. Let's go to your dashboard.", type: "bot" },
  ];

  const [messages, setMessages] = useState<any[]>([chatFlow[0], chatFlow[1]]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user response
    setMessages(prev => [...prev, { text: inputValue, type: "user" }]);
    setInputValue("");

    // Move to next bot question
    const nextStep = step + 1;
    setStep(nextStep);

    setTimeout(() => {
      const nextBotMessage = chatFlow[nextStep + 1];
      if (nextBotMessage) {
        setMessages(prev => [...prev, nextBotMessage]);
        if (!nextBotMessage.inputRequired) {
          // If it's the last message, redirect
          setTimeout(() => router.push("/dashboard"), 3000);
        }
      }
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen bg-blue-50 dark:bg-zinc-950 p-4 max-w-md mx-auto">
      <div className="flex-1 overflow-y-auto space-y-6 pt-12 pb-24 px-2">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-end gap-2 max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {msg.type === 'bot' && (
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
              )}
              <div 
                className={`p-4 rounded-3xl text-lg shadow-sm ${
                  msg.type === 'user' 
                  ? 'bg-primary text-white rounded-br-sm' 
                  : 'bg-white dark:bg-zinc-900 border border-border rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      {messages[messages.length - 1]?.inputRequired && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t">
          <div className="max-w-md mx-auto flex gap-3">
            <Button size="icon" variant="secondary" className="h-16 w-16 rounded-full shrink-0">
              <Mic size={28} />
            </Button>
            <Input 
              className="h-16 rounded-3xl text-lg px-6 flex-1 shadow-sm border-2 border-primary/20"
              placeholder="Type or speak..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              type={messages[messages.length - 1].typeInput || "text"}
            />
            <Button size="icon" className="h-16 w-16 rounded-full shrink-0" onClick={handleSend}>
              <ArrowRight size={28} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
