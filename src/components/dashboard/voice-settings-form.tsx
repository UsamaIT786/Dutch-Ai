"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import React, { useState, useTransition } from "react";
import { adjustAndPreviewVoiceAction } from "@/app/actions";
import { Loader2, Play } from "lucide-react";

const formSchema = z.object({
  text: z.string().min(10, "Please enter at least 10 characters.").max(500, "Text cannot exceed 500 characters."),
  tone: z.number().min(-1).max(1).default(0),
  speed: z.number().min(0.5).max(2).default(1),
  emotion: z.number().min(-1).max(1).default(0),
});

type FormValues = z.infer<typeof formSchema>;

export default function VoiceSettingsForm() {
  const [isPending, startTransition] = useTransition();
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "Hallo, dit is een test van de dynamische steminstellingen. Pas de schuifregelaars aan en luister naar het verschil.",
      tone: 0,
      speed: 1,
      emotion: 0,
    },
  });

  function onSubmit(values: FormValues) {
    setAudioUrl(null);
    startTransition(async () => {
      const result = await adjustAndPreviewVoiceAction(values);
      if (result.success && result.data) {
        setAudioUrl(result.data.media);
        toast({
          title: "Preview Generated",
          description: "Your audio preview is ready to be played.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Error Generating Preview",
          description: result.error || "An unknown error occurred.",
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Preview Text</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter the text you want the AI to speak..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FormField
            control={form.control}
            name="tone"
            render={({ field: { value, onChange } }) => (
              <FormItem>
                <FormLabel>Tone: {value.toFixed(2)}</FormLabel>
                <FormControl>
                  <Slider
                    min={-1}
                    max={1}
                    step={0.1}
                    defaultValue={[value]}
                    onValueChange={(vals) => onChange(vals[0])}
                  />
                </FormControl>
                <FormDescription>Low (-1) to High (1)</FormDescription>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="speed"
            render={({ field: { value, onChange } }) => (
              <FormItem>
                <FormLabel>Speed: {value.toFixed(2)}x</FormLabel>
                <FormControl>
                  <Slider
                    min={0.5}
                    max={2}
                    step={0.1}
                    defaultValue={[value]}
                    onValueChange={(vals) => onChange(vals[0])}
                  />
                </FormControl>
                <FormDescription>Slow (0.5x) to Fast (2x)</FormDescription>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="emotion"
            render={({ field: { value, onChange } }) => (
              <FormItem>
                <FormLabel>Emotion: {value.toFixed(2)}</FormLabel>
                <FormControl>
                  <Slider
                    min={-1}
                    max={1}
                    step={0.1}
                    defaultValue={[value]}
                    onValueChange={(vals) => onChange(vals[0])}
                  />
                </FormControl>
                <FormDescription>Negative (-1) to Positive (1)</FormDescription>
              </FormItem>
            )}
          />
        </div>

        <div className="flex items-center gap-4">
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Play className="mr-2 h-4 w-4" />
              )}
              Preview TTS
            </Button>
            {audioUrl && <audio controls src={audioUrl} autoPlay className="max-w-xs" />}
        </div>
      </form>
    </Form>
  );
}
