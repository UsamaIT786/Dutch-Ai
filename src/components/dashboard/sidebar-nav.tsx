
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BotMessageSquare,
  Phone,
  FileText,
  Bot,
  SlidersHorizontal,
  Settings,
  PanelLeft,
  LayoutDashboard,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/assistant", icon: BotMessageSquare, label: "Assistant" },
  { href: "/dashboard/calls", icon: Phone, label: "Active Calls" },
  { href: "/dashboard/transcripts", icon: FileText, label: "Transcripts" },
  { href: "/dashboard/flows", icon: Bot, label: "Conversation Flows" },
  { href: "/dashboard/settings", icon: SlidersHorizontal, label: "Voice Settings" },
];

function NavContent() {
  const pathname = usePathname();
  return (
    <TooltipProvider>
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/"
          className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
        >
          <BotMessageSquare className="h-5 w-5 transition-all group-hover:scale-110" />
          <span className="sr-only">Dutch AI</span>
        </Link>
        {navItems.map((item) => (
          <Tooltip key={item.href}>
            <TooltipTrigger asChild>
              <Link
                href={item.href}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                  (pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/dashboard" && item.href !== "/"))
                    ? "bg-accent text-accent-foreground"
                    : ""
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="sr-only">{item.label}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">{item.label}</TooltipContent>
          </Tooltip>
        ))}
      </nav>
      <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
            >
              <Settings className="h-5 w-5" />
              <span className="sr-only">System Settings</span>
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">System Settings</TooltipContent>
        </Tooltip>
      </nav>
    </TooltipProvider>
  );
}


export function DashboardSidebarNav() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard') || pathname === '/assistant';

  return (
    <>
      {isDashboard && (
        <>
          <aside className="fixed inset-y-0 left-0 z-10 hidden sm:flex w-14 flex-col border-r bg-background">
            <NavContent />
          </aside>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden fixed top-3 left-3 z-20">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center justify-start font-bold font-headline text-lg">
                      <BotMessageSquare className="h-6 w-6 mr-2 text-primary" />
                      Dutch AI
                    </Link>
                  </SheetTitle>
                  <SheetDescription className="sr-only">Main navigation menu</SheetDescription>
                </SheetHeader>
              <nav className="grid gap-6 text-lg font-medium mt-6">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground",
                      (pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/dashboard" && item.href !== "/")) ? "text-foreground" : ""
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </>
      )}
    </>
  );
}

