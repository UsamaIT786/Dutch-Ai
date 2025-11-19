import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { BotMessageSquare } from "lucide-react";
import React from "react";
import { DashboardSidebarNav } from "../dashboard/sidebar-nav";
import { UserNav } from "./user-nav";
import { cookies } from 'next/headers';

export function Header({ children }: { children?: React.ReactNode }) {
  const user = cookies().get("user")?.value;
  
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-4">
        <div className="sm:hidden">
          <DashboardSidebarNav />
        </div>
        {children}
        <Link href="/" className="flex items-center justify-center font-bold font-headline text-lg">
          <BotMessageSquare className="h-6 w-6 mr-2 text-primary" />
          <span className="hidden sm:inline-block">Dutch AI Voice Assistant</span>
          <span className="sm:hidden">Dutch AI</span>
        </Link>
      </div>
      <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
        {!user ? (
          <>
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </>
        ) : (
          <>
            <Button variant="ghost" asChild>
                <Link href="/assistant">Assistant</Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="/dashboard">Dashboard</Link>
            </Button>
          </>
        )}
        <ThemeToggle />
        <UserNav userEmail={user} />
      </nav>
    </header>
  );
}
