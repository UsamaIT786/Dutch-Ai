
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { MicButton } from "@/components/assistant/mic-button";
import { TranscriptBubble } from "@/components/assistant/transcript-bubble";
import { VoiceProfileSelector } from "@/components/assistant/voice-profile-selector";
import { Waveform } from "@/components/assistant/waveform";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Timer, Wifi, Send, Trash2 } from "lucide-react";
import React, { useState, useEffect, useRef, FormEvent } from "react";
import { motion } from "framer-motion";

type TranscriptMessage = {
  sender: "user" | "ai";
  text: string;
};

const initialTranscript: TranscriptMessage[] = [
  { sender: "user", text: "Hallo, ik wil graag een afspraak maken." },
  { sender: "ai", text: "Natuurlijk, waarvoor wilt u een afspraak maken?" },
  { sender: "user", text: "Voor een lifestyle coaching sessie." },
  { sender: "ai", text: "Prima. Ik heb op dinsdag om 14:00 uur een plekje. Schikt dat?" },
];

export default function AssistantPage() {
  const [isListening, setIsListening] = useState(false);
  const [conversationActive, setConversationActive] = useState(false);
  const [duration, setDuration] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState<TranscriptMessage[]>([]);
  const [chatTranscript, setChatTranscript] = useState<TranscriptMessage[]>(initialTranscript);
  const [inputText, setInputText] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (conversationActive) {
      timer = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [conversationActive]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [liveTranscript, chatTranscript, conversationActive]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const handleMicToggle = () => {
    if (!conversationActive) {
      // Start a new conversation
      setConversationActive(true);
      setIsListening(true);
      setLiveTranscript([]);
      setDuration(0);
    } else {
      // Pause/resume listening within the active conversation
      setIsListening(prev => !prev);
    }
  };

  const stopConversation = () => {
    setConversationActive(false);
    setIsListening(false);
    setLiveTranscript([]); 
    setDuration(0);
  }
  
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (inputText.trim() === "") return;
    
    const newUserMessage: TranscriptMessage = { sender: "user", text: inputText };
    setChatTranscript(prev => [...prev, newUserMessage]);
    setInputText("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: TranscriptMessage = { sender: "ai", text: "Dit is een gesimuleerd tekst-antwoord." };
      setChatTranscript(prev => [...prev, aiResponse]);
    }, 1000);
  };
  
  const handleClearChat = () => {
    if(conversationActive) {
        setLiveTranscript([]);
    } else {
        setChatTranscript([]);
    }
  }

  const currentTranscript = conversationActive ? liveTranscript : chatTranscript;
  
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-background">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6 p-4 sm:p-6 overflow-y-auto">
        {/* Main Content */}
        <div className="flex flex-col gap-6 h-full">
          <Card className="flex-1 flex flex-col rounded-2xl shadow-lg overflow-hidden">
            <CardHeader>
              <CardTitle className="font-headline">Live Transcript</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
                <div className="space-y-4">
                  {currentTranscript.map((msg, index) => (
                    <TranscriptBubble key={index} sender={msg.sender} text={msg.text} />
                  ))}
                  {currentTranscript.length === 0 && !conversationActive && (
                     <div className="text-center text-muted-foreground pt-12">
                        <p>Your text chat history will appear here.</p>
                        <p>Or click the microphone to start a voice conversation.</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
              <Separator />
              <div className="p-4 md:p-6 bg-muted/50">
                 <form onSubmit={handleSendMessage} className="flex gap-2">
                    <Input 
                      placeholder="Type a message..." 
                      className="flex-1"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      disabled={conversationActive}
                    />
                    <Button type="submit" size="icon" disabled={conversationActive}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                <div className="flex items-center justify-center pt-4">
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <MicButton isListening={isListening} onToggle={handleMicToggle} />
                  </motion.div>
                </div>
                {isListening && <Waveform />}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Side Panel */}
        <div className="flex flex-col gap-6 mt-6 lg:mt-0">
          <Card className="rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-headline">Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <Button onClick={handleClearChat} disabled={currentTranscript.length === 0} variant="outline" className="w-full">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear Chat
                </Button>
              <Button onClick={stopConversation} disabled={!conversationActive} variant="destructive" className="w-full">
                Stop Conversation
              </Button>
              <Separator />
              <p className="text-sm text-muted-foreground text-center">Click the microphone to start, pause, or resume the conversation.</p>
              <VoiceProfileSelector />
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-headline">Session Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge variant={conversationActive ? "default" : "outline"} className={conversationActive ? (isListening ? "bg-green-500 text-white" : "bg-yellow-500 text-white") : ""}>
                  {conversationActive ? (isListening ? "Listening" : "Paused") : "Idle"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2"><Timer className="h-4 w-4" /> Duration</span>
                <span className="font-mono">{formatDuration(duration)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2"><Wifi className="h-4 w-4" /> Latency</span>
                <span className="font-mono text-green-500">120ms</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
