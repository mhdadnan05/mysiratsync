import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { recentActivity, circles } from "@/lib/placeholder-data";
import { Bell } from "lucide-react";

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Recent Activity</CardTitle>
        <CardDescription>Updates from your circles.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivity.map((activity) => {
            const circle = circles.find(c => c.id === activity.circleId);
            const circleInitials = circle?.name.split(' ').map(n => n[0]).join('');
            return (
              <div key={activity.id} className="flex items-start space-x-4">
                <Avatar>
                  <AvatarImage src={circle?.imageUrl} data-ai-hint={circle?.imageHint} />
                  <AvatarFallback>{circleInitials}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {activity.circleName}
                  </p>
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
