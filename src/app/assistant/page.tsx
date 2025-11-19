"use client";

import { Header } from "@/components/common/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { MicButton } from "@/components/assistant/mic-button";
import { TranscriptBubble } from "@/components/assistant/transcript-bubble";
import { VoiceProfileSelector } from "@/components/assistant/voice-profile-selector";
import { Waveform } from "@/components/assistant/waveform";
import { Badge } from "@/components/ui/badge";
import { Timer, Wifi } from "lucide-react";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const sampleTranscript = [
  { sender: "user", text: "Hallo, ik wil graag een afspraak maken." },
  { sender: "ai", text: "Natuurlijk, waarvoor wilt u een afspraak maken?" },
  { sender: "user", text: "Voor een lifestyle coaching sessie." },
  { sender: "ai", text: "Prima. Ik heb op dinsdag om 14:00 uur een plekje. Schikt dat?" },
];

export default function AssistantPage() {
  const [isListening, setIsListening] = useState(false);
  const [conversationActive, setConversationActive] = useState(false);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (conversationActive) {
      setDuration(0);
      timer = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [conversationActive]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const handleToggleConversation = () => {
    setConversationActive(!conversationActive);
    setIsListening(!conversationActive);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      <div className="flex-1 grid md:grid-cols-[1fr_300px] gap-6 p-6 overflow-hidden">
        {/* Main Content */}
        <div className="flex flex-col gap-6">
          <Card className="flex-1 flex flex-col rounded-2xl shadow-lg overflow-hidden">
            <CardHeader>
              <CardTitle className="font-headline">Live Transcript</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  {sampleTranscript.map((msg, index) => (
                    <TranscriptBubble key={index} sender={msg.sender} text={msg.text} />
                  ))}
                </div>
              </ScrollArea>
              <Separator />
              <div className="p-6 bg-muted/50">
                {isListening && <Waveform />}
                <div className="flex items-center justify-center pt-4">
                  <MicButton isListening={isListening} onToggle={() => setIsListening(!isListening)} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Side Panel */}
        <div className="flex flex-col gap-6">
          <Card className="rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-headline">Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button onClick={handleToggleConversation} className="w-full" size="lg">
                  {conversationActive ? "Stop Conversation" : "Start Conversation"}
                </Button>
              </motion.div>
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
                <Badge variant={conversationActive ? "default" : "outline"} className={conversationActive ? "bg-green-500 text-white" : ""}>
                  {conversationActive ? "Active" : "Idle"}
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
