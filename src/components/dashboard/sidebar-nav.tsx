"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BotMessageSquare, Phone, FileText, Bot, SlidersHorizontal, Settings } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: BotMessageSquare, label: "Overview" },
  { href: "/dashboard/calls", icon: Phone, label: "Active Calls" },
  { href: "/dashboard/transcripts", icon: FileText, label: "Transcripts" },
  { href: "/dashboard/flows", icon: Bot, label: "Conversation Flows" },
  { href: "/dashboard/settings", icon: SlidersHorizontal, label: "Voice Settings" },
];

export function DashboardSidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      <TooltipProvider>
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
          <Link
            href="/dashboard"
            className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
          >
            <BotMessageSquare className="h-5 w-5 transition-all group-hover:scale-110" />
            <span className="sr-only">Holla AI</span>
          </Link>
          {navItems.map((item) => (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                    pathname.startsWith(item.href) && (item.href !== "/dashboard" || pathname === "/dashboard")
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
    </aside>
  );
}
