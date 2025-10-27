import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame, Star, Target } from "lucide-react"
import { userStats, currentUser } from "@/lib/placeholder-data"

export function StatsCards() {
  const stats = userStats[currentUser.id];
  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' }).replace(' ', '_');
  const completionRate = stats.monthly_summary[currentMonth]?.completion_rate || 88.2;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
          <Flame className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.streak.current} Days</div>
          <p className="text-xs text-muted-foreground">Keep it up!</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Best Streak</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.streak.best} Days</div>
          <p className="text-xs text-muted-foreground">Your personal record</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">This Month</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{completionRate}%</div>
          <p className="text-xs text-muted-foreground">Prayer completion</p>
        </CardContent>
      </Card>
    </div>
  )
}
