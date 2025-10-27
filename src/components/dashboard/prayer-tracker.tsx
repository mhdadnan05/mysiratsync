"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { DailyLog, Prayer } from "@/lib/types"
import { userStats, currentUser } from "@/lib/placeholder-data"
import { cn } from "@/lib/utils"
import { CloudSun, Moon, Sun, Sunrise, Sunset } from "lucide-react"

const prayerIcons: Record<Prayer, React.ReactNode> = {
  Fajr: <Sunrise className="h-5 w-5" />,
  Dhuhr: <Sun className="h-5 w-5" />,
  Asr: <CloudSun className="h-5 w-5" />,
  Maghrib: <Sunset className="h-5 w-5" />,
  Isha: <Moon className="h-5 w-5" />,
}

const prayerTimes: Record<Prayer, string> = {
    Fajr: "5:30 AM",
    Dhuhr: "1:15 PM",
    Asr: "4:45 PM",
    Maghrib: "7:00 PM",
    Isha: "8:30 PM",
}

export function PrayerTracker() {
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = userStats[currentUser.id]?.daily_logs[today] || {};
  
  const [checkedPrayers, setCheckedPrayers] = React.useState<DailyLog>(todayLogs);

  const handleCheckedChange = (prayer: Prayer) => {
    setCheckedPrayers(prev => ({ ...prev, [prayer]: !prev[prayer] }));
  };
  
  const prayers: Prayer[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Today&apos;s Prayers</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {prayers.map((prayer) => (
            <div key={prayer} className="flex items-center space-x-4">
               <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                {prayerIcons[prayer]}
              </div>
              <div className="flex-1">
                <Label htmlFor={prayer} className={cn("text-base font-medium", checkedPrayers[prayer] && "line-through text-muted-foreground")}>
                  {prayer}
                </Label>
                <p className="text-sm text-muted-foreground">{prayerTimes[prayer]}</p>
              </div>
              <Checkbox
                id={prayer}
                checked={!!checkedPrayers[prayer]}
                onCheckedChange={() => handleCheckedChange(prayer)}
                className="h-6 w-6"
                aria-label={`Mark ${prayer} as completed`}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
