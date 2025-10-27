import { StatsCards } from "@/components/dashboard/stats-cards";
import { PrayerTracker } from "@/components/dashboard/prayer-tracker";
import { PrayerChart } from "@/components/dashboard/prayer-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <StatsCards />
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <PrayerTracker />
        </div>
        <div className="md:col-span-2">
          <PrayerChart />
        </div>
      </div>
      <div>
        <RecentActivity />
      </div>
    </div>
  );
}
