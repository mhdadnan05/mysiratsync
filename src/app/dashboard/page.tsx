import { StatsCards } from "@/components/dashboard/stats-cards";
import { PrayerTracker } from "@/components/dashboard/prayer-tracker";
import { PrayerChart } from "@/components/dashboard/prayer-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { YourCircles } from "@/components/dashboard/your-circles";
import { FamilyCircles } from "@/components/dashboard/family-circles";

export default function DashboardPage() {
  return (
    <div className="grid gap-8">
      <StatsCards />
      <div className="grid xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 grid gap-8">
          <YourCircles />
          <FamilyCircles />
          <PrayerChart />
        </div>
        <div className="xl:col-span-1 grid gap-8">
          <PrayerTracker />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
