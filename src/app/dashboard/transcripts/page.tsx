import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { transcripts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function TranscriptsListPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Transcripts</h1>
        <p className="text-muted-foreground">Review and analyze past conversations.</p>
      </div>
      <div className="space-y-4">
        {transcripts.map((transcript) => (
          <Card key={transcript.id} className="rounded-2xl shadow-sm">
            <CardHeader className="grid grid-cols-[1fr_150px] items-start gap-4 space-y-0">
                <div className="space-y-1">
                    <CardTitle>Conversation with {transcript.caller.name}</CardTitle>
                    <CardDescription>
                        Call Type: {transcript.callType} &middot; Duration: {transcript.duration}
                    </CardDescription>
                </div>
                <div className="flex items-center space-x-1 rounded-md text-secondary-foreground">
                    <Button asChild variant="outline" className="ml-auto gap-1">
                        <Link href={`/dashboard/transcripts/${transcript.id}`}>
                            View Details <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground italic">
                    "{transcript.summary}"
                </p>
                <div className="text-xs text-muted-foreground mt-4">{transcript.timestamp}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
