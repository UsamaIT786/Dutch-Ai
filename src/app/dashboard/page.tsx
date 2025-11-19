
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Phone, Users, Clock } from "lucide-react";
import { recentActivities } from "@/lib/data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Overview</h1>
            <p className="text-muted-foreground">Welcome to your Dutch AI Voice Assistant dashboard.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Calls
              </CardTitle>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">
                +2 since last hour
              </p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Users
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,257</div>
              <p className="text-xs text-muted-foreground">
                +180.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Call Duration</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3:42 min</div>
              <p className="text-xs text-muted-foreground">
                +12s from yesterday
              </p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Status</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">Operational</div>
              <p className="text-xs text-muted-foreground">
                All systems running smoothly
              </p>
            </CardContent>
          </Card>
        </div>
        <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline mb-4">Recent Activity</h2>
             <Card className="rounded-2xl shadow-sm">
                <CardContent className="p-6">
                    {recentActivities.length > 0 ? (
                        <div className="space-y-4">
                            {recentActivities.map((activity) => (
                                <div key={activity.id} className="flex flex-wrap items-center gap-4">
                                    <Avatar className="h-9 w-9">
                                        <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="grid gap-1 flex-1">
                                        <p className="text-sm font-medium leading-none">
                                            {activity.action}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                           <span className="font-semibold">{activity.user.name}</span> {activity.details}
                                        </p>
                                    </div>
                                    <div className="ml-auto text-sm text-muted-foreground whitespace-nowrap">
                                        {activity.timestamp}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                         <p className="text-muted-foreground">No recent activity to display.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
