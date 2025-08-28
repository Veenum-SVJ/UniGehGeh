
"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar } from "@/components/ui/calendar";
import { BookOpen, CalendarDays, TrendingUp } from "lucide-react";

const enrolledCourses = [
  { title: "Gbimology", progress: 75 },
  { title: "Financial Ambiance", progress: 40 },
  { title: "Wisdom and Understanding", progress: 15 },
];

const recommendedCourses = [
  { title: "Know Your Worth", description: "Build unshakeable self-esteem." },
  { title: "Poverty Elevation", description: "Rise above poverty for good." },
  { title: "Manipulation Logistics", description: "Defend against manipulation." },
];

export default function DashboardPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <div className="container py-12 md:py-16 animate-fade-in">
        <div className="mb-8">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Student Dashboard</h1>
            <p className="mt-2 text-lg text-muted-foreground">Welcome back, continue your journey to wisdom.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
                {/* Learning Progress */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen />
                            My Learning Progress
                        </CardTitle>
                        <CardDescription>Keep track of your enrolled courses.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {enrolledCourses.map(course => (
                            <div key={course.title}>
                                <div className="flex justify-between mb-2">
                                    <h3 className="font-medium">{course.title}</h3>
                                    <p className="text-sm text-muted-foreground">{course.progress}%</p>
                                </div>
                                <Progress value={course.progress} />
                            </div>
                        ))}
                         <Button asChild>
                            <Link href="/courses">Explore More Courses</Link>
                        </Button>
                    </CardContent>
                </Card>

                 {/* Recommended Courses */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp />
                           Recommended For You
                        </CardTitle>
                        <CardDescription>Expand your wisdom with these courses.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                       {recommendedCourses.map(course => (
                           <Card key={course.title} className="p-4 hover:bg-muted transition-colors">
                               <h3 className="font-semibold">{course.title}</h3>
                               <p className="text-sm text-muted-foreground mt-1">{course.description}</p>
                               <Button variant="link" className="p-0 h-auto mt-2">Learn More</Button>
                           </Card>
                       ))}
                    </CardContent>
                </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                         <CardTitle className="flex items-center gap-2">
                            <CalendarDays />
                            Calendar
                        </CardTitle>
                        <CardDescription>Your upcoming events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md border"
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
