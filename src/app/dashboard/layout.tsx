
import { DashboardSidebarNav } from "@/components/dashboard/sidebar-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <DashboardSidebarNav />
      <div className="flex flex-col sm:pl-14">
        <main className="flex-1 p-4 sm:p-6 md:gap-8">
          {children}
        </main>
      </div>
    </div>
  );
}
