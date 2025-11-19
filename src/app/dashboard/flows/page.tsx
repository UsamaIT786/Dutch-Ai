"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { flows } from "@/lib/data";
import { motion } from "framer-motion";
import { PlusCircle, Bot, Zap } from "lucide-react";

export default function ConversationFlowsPage() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        ease: "easeInOut",
      },
    }),
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Conversation Flows</h1>
          <p className="text-muted-foreground">Design and manage your AI's conversation logic.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Flow
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {flows.map((flow, i) => (
          <motion.div
            key={flow.id}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <Card className="rounded-2xl shadow-lg h-full flex flex-col hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-secondary/20">
                    <Bot className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <CardTitle className="font-headline">{flow.name}</CardTitle>
                    <CardDescription>{flow.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div className="text-sm text-muted-foreground space-y-2">
                    <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-yellow-500" /> {flow.triggers} Triggers</div>
                    <div className="flex items-center gap-2"><Bot className="h-4 w-4 text-blue-500" /> {flow.steps} Steps</div>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-muted-foreground">Last updated: {flow.lastUpdated}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
