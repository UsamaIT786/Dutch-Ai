import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { BotMessageSquare } from "lucide-react";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Link href="/" className="flex items-center justify-center font-bold font-headline text-lg">
        <BotMessageSquare className="h-6 w-6 mr-2 text-primary" />
        Holla AI
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
        <Button variant="ghost" asChild>
            <Link href="/assistant">Assistant</Link>
        </Button>
        <Button variant="ghost" asChild>
            <Link href="/dashboard">Dashboard</Link>
        </Button>
        <ThemeToggle />
      </nav>
    </header>
  );
}
