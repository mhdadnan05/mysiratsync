"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { userStats, currentUser } from "@/lib/placeholder-data"
import { Prayer } from "@/lib/types"

const prayers: Prayer[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

const getWeeklyData = () => {
    const data = [];
    const today = new Date();
    const logs = userStats[currentUser.id].daily_logs;

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateString = date.toISOString().split('T')[0];
        const dayLogs = logs[dateString] || {};
        
        let total = 0;
        prayers.forEach(p => {
            if(dayLogs[p]) total++;
        });

        data.push({
            name: date.toLocaleDateString('en-US', { weekday: 'short' }),
            total,
        });
    }
    return data;
}

const data = getWeeklyData();

export function PrayerChart() {
  return (
     <Card>
        <CardHeader>
            <CardTitle className="font-headline">Weekly Consistency</CardTitle>
            <CardDescription>Prayers completed over the last 7 days.</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
                <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
                domain={[0, 5]}
                />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
            </ResponsiveContainer>
        </CardContent>
    </Card>
  )
}
