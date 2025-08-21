"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, Sector, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import * as React from "react";

const enrollmentData = [
  { course: "Finance 101", enrollments: 280 },
  { course: "Relationships", enrollments: 190 },
  { course: "Startup Gist", enrollments: 350 },
  { course: "Meme Magic", enrollments: 120 },
  { course: "Persuasion", enrollments: 210 },
];

const revenueData = [
    { date: "01/05", revenue: 150000 },
    { date: "08/05", revenue: 250000 },
    { date: "15/05", revenue: 200000 },
    { date: "22/05", revenue: 380000 },
    { date: "29/05", revenue: 500000 },
];

const subscriptionData = [
  { name: 'Free', value: 15000, fill: "var(--color-free)" },
  { name: 'Premium', value: 8500, fill: "var(--color-premium)" },
  { name: 'VIP', value: 1500, fill: "var(--color-vip)" },
];

const chartConfig = {
    enrollments: { label: "Enrollments", color: "hsl(var(--primary))" },
    revenue: { label: "Revenue (₦)", color: "hsl(var(--accent))" },
    free: { label: "Free", color: "hsl(var(--chart-1))" },
    premium: { label: "Premium", color: "hsl(var(--chart-2))" },
    vip: { label: "VIP", color: "hsl(var(--primary))" },
};

export default function AdminAnalyticsPage() {
  return (
    <div className="grid gap-6">
       <div>
        <h1 className="text-2xl font-bold font-headline">Analytics</h1>
        <p className="text-muted-foreground">Track your university's performance and growth.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Enrollments by Course</CardTitle>
                <CardDescription>Showing sign-ups for each course.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                    <BarChart accessibilityLayer data={enrollmentData}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="course" tickLine={false} tickMargin={10} axisLine={false} />
                        <YAxis />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="enrollments" fill="var(--color-enrollments)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Subscription Tiers</CardTitle>
                <CardDescription>Breakdown of user subscription plans.</CardDescription>
            </CardHeader>
             <CardContent className="flex-1 pb-0">
                <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square max-h-[250px]"
                >
                <PieChart>
                    <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                    />
                    <Pie data={subscriptionData} dataKey="value" nameKey="name" innerRadius={60} />
                </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
         <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Revenue Over Time</CardTitle>
                <CardDescription>Monthly revenue trend for the last 30 days.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                    <LineChart accessibilityLayer data={revenueData} margin={{ left: 12, right: 12 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                         <YAxis tickPrefix="₦" />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Line
                            dataKey="revenue"
                            type="natural"
                            stroke="var(--color-revenue)"
                            strokeWidth={2}
                            dot={{
                                fill: "var(--color-revenue)",
                            }}
                            activeDot={{
                                r: 6,
                            }}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
