import type { Metadata } from "next";
import { Providers } from "@/components/common/providers";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { Header } from "@/components/common/header";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Dutch AI Voice Assistant",
  description: "Human-like Dutch AI Voice Assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = cookies().get("user")?.value;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Providers>
          <Header user={user} />
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
