"use client";

import { useState, useRef, useEffect } from "react";
import { Mic, Send, AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  isEmergency?: boolean;
}

export default function AIChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "bot", text: "Namaste! I am Aura, your personal health companion. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Mock API Call to AI Engine
    setTimeout(() => {
      setIsTyping(false);
      const isEmergency = userMsg.text.toLowerCase().includes("chest pain");
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: isEmergency 
          ? "I am detecting a medical emergency. Please press the SOS button immediately. I am notifying your family."
          : `I understand you said: "${userMsg.text}". Remember to take your evening medicines after dinner.`,
        isEmergency
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1500);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In a real implementation, start WebSpeech API or audio recording here
  };

  return (
    <div className="flex flex-col h-screen bg-blue-50/50 dark:bg-zinc-950 max-w-md mx-auto">
      {/* Header */}
      <header className="h-20 bg-primary flex items-center px-4 shrink-0 shadow-md z-10 rounded-b-3xl">
        <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20" onClick={() => router.back()}>
          <ArrowLeft size={24} />
        </Button>
        <div className="flex items-center gap-3 ml-2">
          <Avatar className="h-10 w-10 border-2 border-primary-foreground/30">
            <AvatarFallback className="bg-white text-primary font-bold">A</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold text-primary-foreground leading-tight">Aura Assistant</h1>
            <p className="text-primary-foreground/80 text-xs font-medium">Online</p>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-end gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              {msg.role === 'bot' && (
                <Avatar className="h-8 w-8 shrink-0 shadow-sm border border-border">
                  <AvatarFallback className="bg-primary text-white text-xs">A</AvatarFallback>
                </Avatar>
              )}

              <div className={`p-4 text-[17px] shadow-sm rounded-3xl ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-br-sm' 
                  : msg.isEmergency 
                    ? 'bg-red-100 text-red-900 border border-red-200 dark:bg-red-900/50 dark:text-red-100 rounded-bl-sm'
                    : 'bg-white dark:bg-zinc-900 border border-border rounded-bl-sm'
              }`}>
                {msg.isEmergency && (
                  <div className="flex items-center gap-2 font-bold mb-2 text-red-600 dark:text-red-400">
                    <AlertTriangle size={20} /> Emergency Detected
                  </div>
                )}
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-end gap-2 max-w-[85%]">
              <Avatar className="h-8 w-8 shrink-0 shadow-sm border border-border">
                <AvatarFallback className="bg-primary text-white text-xs">A</AvatarFallback>
              </Avatar>
              <div className="p-4 bg-white dark:bg-zinc-900 border border-border rounded-3xl rounded-bl-sm shadow-sm flex items-center gap-1">
                <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background border-t shrink-0">
        <div className="flex gap-2 items-center">
          <Button 
            size="icon" 
            onClick={toggleRecording}
            className={`h-14 w-14 rounded-full shrink-0 transition-all ${
              isRecording ? 'bg-red-500 hover:bg-red-600 animate-pulse' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            <Mic size={28} />
          </Button>
          <Input 
            className="h-14 rounded-3xl text-lg px-6 flex-1 shadow-sm border-2 border-primary/20 bg-white dark:bg-zinc-950"
            placeholder={isRecording ? "Listening..." : "Message Aura..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isRecording}
          />
          {input.trim() && (
            <Button size="icon" className="h-14 w-14 rounded-full shrink-0 animate-in zoom-in" onClick={handleSend}>
              <Send size={24} className="ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
