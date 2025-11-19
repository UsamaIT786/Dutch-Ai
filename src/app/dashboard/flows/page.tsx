"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { flows as initialFlows } from "@/lib/data";
import { motion } from "framer-motion";
import { PlusCircle, Bot, Zap } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

type Flow = typeof initialFlows[0];

const newFlowSchema = z.object({
  name: z.string().min(1, "Name is required."),
  description: z.string().min(1, "Description is required."),
});

type NewFlowForm = z.infer<typeof newFlowSchema>;

export default function ConversationFlowsPage() {
  const [flows, setFlows] = useState<Flow[]>(initialFlows);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<NewFlowForm>({
    resolver: zodResolver(newFlowSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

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

  const handleCreateFlow = (data: NewFlowForm) => {
    const newFlow: Flow = {
      id: (flows.length + 1).toString(),
      name: data.name,
      description: data.description,
      triggers: 0,
      steps: 0,
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    setFlows(prevFlows => [newFlow, ...prevFlows]);
    form.reset();
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Conversation Flows</h1>
          <p className="text-muted-foreground">Design and manage your AI's conversation logic.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Flow
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={form.handleSubmit(handleCreateFlow)}>
              <DialogHeader>
                <DialogTitle>Create New Flow</DialogTitle>
                <DialogDescription>
                  Give your new conversation flow a name and a description.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input id="name" {...form.register("name")} className="col-span-3" />
                </div>
                 {form.formState.errors.name && <p className="col-start-2 col-span-3 text-red-500 text-xs">{form.formState.errors.name.message}</p>}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Input id="description" {...form.register("description")} className="col-span-3" />
                </div>
                 {form.formState.errors.description && <p className="col-start-2 col-span-3 text-red-500 text-xs">{form.formState.errors.description.message}</p>}
              </div>
              <DialogFooter>
                <Button type="submit">Create Flow</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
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
