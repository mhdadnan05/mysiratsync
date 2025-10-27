
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { recentActivity, circles, users } from "@/lib/placeholder-data";
import { Bell, Circle, LogIn, PlusCircle } from "lucide-react";
import Link from "next/link";

function getActivityIcon(activity: (typeof recentActivity)[0]) {
    if (activity.text.includes('logged in')) {
        return <LogIn className="h-4 w-4 text-green-500" />;
    }
    if (activity.text.includes('created a new circle')) {
        return <PlusCircle className="h-4 w-4 text-blue-500" />;
    }
    if (activity.circleId) {
        return <Circle className="h-4 w-4 text-primary" />;
    }
    return <Bell className="h-4 w-4 text-muted-foreground" />;
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Recent Activity</CardTitle>
        <CardDescription>Updates from your community.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivity.map((activity) => {
            const user = activity.userId ? users.find(u => u.id === activity.userId) : null;
            const circle = activity.circleId ? circles.find(c => c.id === activity.circleId) : null;
            
            const avatarUser = user || (circle?.admin_id ? users.find(u => u.id === circle.admin_id) : null);
            const avatarUrl = user?.avatarUrl || circle?.imageUrl;
            const avatarHint = user?.imageHint || circle?.imageHint;
            const avatarFallback = user?.name.split(' ').map(n => n[0]).join('') || circle?.name.split(' ').map(n => n[0]).join('');

            return (
              <div key={activity.id} className="flex items-start space-x-4">
                <div className="relative">
                  <Avatar>
                    <AvatarImage src={avatarUrl} data-ai-hint={avatarHint} />
                    <AvatarFallback>{avatarFallback}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 bg-background p-0.5 rounded-full">
                    {getActivityIcon(activity)}
                  </div>
                </div>

                <div className="flex-1 space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {activity.text}
                  </p>
                   <p className="text-xs text-muted-foreground">
                    {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            )
          })}
           {recentActivity.length === 0 && (
             <div className="text-center text-muted-foreground py-8">
                <Bell className="mx-auto h-8 w-8 mb-2" />
                <p>No recent activity.</p>
             </div>
           )}
        </div>
      </CardContent>
    </Card>
  );
}
