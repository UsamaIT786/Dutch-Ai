
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimatedMicrophone } from "@/components/landing/animated-microphone";
import { ArrowRight, BotMessageSquare, LayoutDashboard, Zap, SlidersHorizontal, BarChart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-7xl/none">
                    Human-like Dutch AI Voice Assistant
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Engage in natural, real-time conversations in Dutch. Our AI understands context, nuance, and sentiment to provide an unparalleled voice experience.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="group">
                    <Link href="/assistant">
                      Start Conversation
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/dashboard">
                      <LayoutDashboard className="mr-2 h-5 w-5" />
                      Open Dashboard
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="hidden lg:flex items-center justify-center">
                 <AnimatedMicrophone />
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary/20 px-3 py-1 text-sm text-secondary-foreground">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">The Future of Voice Interaction</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform provides a comprehensive suite of tools to build, manage, and deploy advanced AI voice assistants.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <div className="grid gap-2 rounded-2xl p-6 bg-card shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-lg font-bold flex items-center gap-2"><BotMessageSquare className="text-primary"/>Real-time Conversation</h3>
                <p className="text-sm text-muted-foreground">
                  Experience fluid, low-latency conversations with our state-of-the-art voice synthesis and recognition.
                </p>
              </div>
              <div className="grid gap-2 rounded-2xl p-6 bg-card shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-lg font-bold flex items-center gap-2"><SlidersHorizontal className="text-primary" />Custom Voice Profiles</h3>
                <p className="text-sm text-muted-foreground">
                  Switch between a friendly lifestyle coach or a professional business assistant to match any scenario.
                </p>
              </div>
              <div className="grid gap-2 rounded-2xl p-6 bg-card shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-lg font-bold flex items-center gap-2"><Zap className="text-primary" />Powerful Dashboard</h3>
                <p className="text-sm text-muted-foreground">
                  Monitor calls, analyze transcripts, and fine-tune your assistant's performance from one central hub.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex items-center justify-center py-6 px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Dutch AI Voice Assistant. All rights reserved.</p>
      </footer>
    </div>
  );
}
