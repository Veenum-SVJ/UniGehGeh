"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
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
import { BookCopy, BellRing, Users, AlertTriangle, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const chartData = [
  { month: "January", users: 1860 },
  { month: "February", users: 3050 },
  { month: "March", users: 2370 },
  { month: "April", users: 2730 },
  { month: "May", users: 2090 },
  { month: "June", users: 2140 },
];

const chartConfig = {
  users: {
    label: "Users",
    color: "hsl(var(--primary))",
  },
};

const recentActivities = [
    { type: 'enrollment', description: 'Ada Okoro enrolled in Financial Prudence 101', time: '5 mins ago'},
    { type: 'post', description: 'New forum post in "Startup Gist"', time: '15 mins ago'},
    { type: 'payment', description: 'Payment of ₦10,000 received from Bayo Adekunle', time: '1 hour ago'},
    { type: 'enrollment', description: 'Dele Johnson enrolled in Relationship Wisdom', time: '3 hours ago'},
]

export default function AdminOverviewPage() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold font-headline">Dashboard Overview</h1>
        <p className="text-muted-foreground">'No Dey Waste Time, Manage Sharp!' - Your university at a glance.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25,480</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <ArrowUp className="h-3 w-3 text-green-500 mr-1"/>+15% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <span className="text-muted-foreground font-bold text-lg">₦</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5,250,000</div>
             <p className="text-xs text-muted-foreground flex items-center">
              <ArrowUp className="h-3 w-3 text-green-500 mr-1"/>+22% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
            <BookCopy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +2 since last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Flagged Posts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">5</div>
            <p className="text-xs text-muted-foreground">
              Needs immediate attention
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>New User Growth</CardTitle>
            <CardDescription>
              January - June 2024
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="users" fill="var(--color-users)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest happenings across the university.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
             {recentActivities.map(activity => (
                 <div key={activity.description} className="flex items-center gap-4">
                   <BellRing className="h-6 w-6 text-primary" />
                   <div className="grid gap-1">
                     <p className="text-sm font-medium leading-none">{activity.description}</p>
                     <p className="text-sm text-muted-foreground">{activity.time}</p>
                   </div>
                </div>
             ))}
              <div className="flex gap-2 mt-4">
                  <Button asChild variant="outline" size="sm"><Link href="/admin/courses">Add Course</Link></Button>
                  <Button asChild variant="outline" size="sm"><Link href="/admin/users">View Users</Link></Button>
                  <Button asChild variant="destructive" size="sm"><Link href="/admin/forum">Moderate Forum</Link></Button>
              </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
