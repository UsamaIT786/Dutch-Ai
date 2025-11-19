import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { transcripts } from "@/lib/data";
import { TranscriptBubble } from "@/components/assistant/transcript-bubble";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export default function TranscriptDetailPage({ params }: { params: { id: string } }) {
  const transcript = transcripts.find(t => t.id === params.id);

  if (!transcript) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Transcript not found</h1>
        <p className="text-muted-foreground">The requested transcript could not be located.</p>
        <Button asChild variant="link" className="mt-4">
            <Link href="/dashboard/transcripts">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Transcripts
            </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
        <div>
            <Button asChild variant="outline" className="mb-4">
                <Link href="/dashboard/transcripts">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Transcripts
                </Link>
            </Button>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Transcript: {transcript.caller.name}</h1>
            <p className="text-muted-foreground">
                {transcript.timestamp} &middot; {transcript.duration}
            </p>
        </div>
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle>Conversation Log</CardTitle>
                <CardDescription>{transcript.summary}</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[500px] pr-4">
                    <div className="space-y-4">
                        {transcript.log.map((entry, index) => (
                            <TranscriptBubble key={index} sender={entry.sender} text={entry.text} />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    </div>
  );
}
