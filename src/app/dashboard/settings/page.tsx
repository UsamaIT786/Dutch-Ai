import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import VoiceSettingsForm from "@/components/dashboard/voice-settings-form";

export default function VoiceSettingsPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Scripts & Voice Settings</h1>
        <p className="text-muted-foreground">Customize your AI's voice and behavior.</p>
      </div>
      <Card className="rounded-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Dynamic Tone Adjustment</CardTitle>
          <CardDescription>
            Use the sliders to adjust the voice settings and click preview to hear the result.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VoiceSettingsForm />
        </CardContent>
      </Card>
    </div>
  );
}
