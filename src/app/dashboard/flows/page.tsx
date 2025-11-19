"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { flows as initialFlows } from "@/lib/data";
import { motion } from "framer-motion";
import { PlusCircle, Bot, Zap, MoreVertical, Edit, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

type Flow = typeof initialFlows[0];

const flowSchema = z.object({
  name: z.string().min(1, "Name is required."),
  description: z.string().min(1, "Description is required."),
});

type FlowForm = z.infer<typeof flowSchema>;

export default function ConversationFlowsPage() {
  const [flows, setFlows] = useState<Flow[]>(initialFlows);
  const [isNewFlowDialogOpen, setIsNewFlowDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingFlow, setEditingFlow] = useState<Flow | null>(null);

  const form = useForm<FlowForm>({
    resolver: zodResolver(flowSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (editingFlow) {
      form.reset({
        name: editingFlow.name,
        description: editingFlow.description,
      });
    } else {
      form.reset({
        name: "",
        description: "",
      });
    }
  }, [editingFlow, form]);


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

  const handleCreateFlow = (data: FlowForm) => {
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
    setIsNewFlowDialogOpen(false);
  };
  
  const handleEditFlow = (data: FlowForm) => {
    if (!editingFlow) return;
    setFlows(prevFlows =>
      prevFlows.map(flow =>
        flow.id === editingFlow.id
          ? { ...flow, name: data.name, description: data.description, lastUpdated: new Date().toISOString().split("T")[0] }
          : flow
      )
    );
    setEditingFlow(null);
    setIsEditDialogOpen(false);
  };
  
  const handleDeleteFlow = (flowId: string) => {
      setFlows(prevFlows => prevFlows.filter(flow => flow.id !== flowId));
  }
  
  const openEditDialog = (flow: Flow) => {
    setEditingFlow(flow);
    setIsEditDialogOpen(true);
  }


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Conversation Flows</h1>
          <p className="text-muted-foreground">Design and manage your AI's conversation logic.</p>
        </div>
        <Dialog open={isNewFlowDialogOpen} onOpenChange={setIsNewFlowDialogOpen}>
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
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-secondary/20">
                            <Bot className="h-6 w-6 text-secondary" />
                        </div>
                        <div>
                            <CardTitle className="font-headline">{flow.name}</CardTitle>
                            <CardDescription>{flow.description}</CardDescription>
                        </div>
                    </div>
                     <AlertDialog>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => openEditDialog(flow)}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    <span>Edit</span>
                                </DropdownMenuItem>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-red-500 focus:text-red-500">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        <span>Delete</span>
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete this flow.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteFlow(flow.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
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
      
       {/* Edit Flow Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={form.handleSubmit(handleEditFlow)}>
              <DialogHeader>
                <DialogTitle>Edit Flow</DialogTitle>
                <DialogDescription>
                  Update the name and description for your flow.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-name" className="text-right">
                    Name
                  </Label>
                  <Input id="edit-name" {...form.register("name")} className="col-span-3" />
                </div>
                {form.formState.errors.name && <p className="col-start-2 col-span-3 text-red-500 text-xs">{form.formState.errors.name.message}</p>}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="edit-description" className="text-right">
                    Description
                  </Label>
                  <Input id="edit-description" {...form.register("description")} className="col-span-3" />
                </div>
                {form.formState.errors.description && <p className="col-start-2 col-span-3 text-red-500 text-xs">{form.formState.errors.description.message}</p>}
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                <Button type="submit">Save Changes</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
    </div>
  );
}
