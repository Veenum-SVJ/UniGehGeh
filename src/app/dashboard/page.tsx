import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, CalendarCheck, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
        <h1 className="font-headline text-xl font-semibold">Dashboard</h1>
        <div className="ml-auto flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/">Back to University</Link>
          </Button>
          <Avatar>
            <AvatarImage src="https://placehold.co/40x40.png" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </header>
      <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8 animate-fade-in">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
                <div className="flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <CardTitle className="font-headline">My Learning Progress</CardTitle>
                </div>
              <CardDescription>Your journey so far. Keep up the great work!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="mb-2 flex justify-between">
                  <p className="font-medium">The Art of Persuasion</p>
                  <p className="text-muted-foreground">75%</p>
                </div>
                <Progress value={75} />
              </div>
              <div>
                <div className="mb-2 flex justify-between">
                  <p className="font-medium">Finding Your Inner GehGeh</p>
                  <p className="text-muted-foreground">40%</p>
                </div>
                <Progress value={40} />
              </div>
              <div>
                <div className="mb-2 flex justify-between">
                  <p className="font-medium">Financial Freedom Blueprint</p>
                  <p className="text-muted-foreground">90%</p>
                </div>
                <Progress value={90} />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <div className="flex items-center gap-3">
                  <CalendarCheck className="h-6 w-6 text-primary" />
                  <CardTitle className="font-headline">My Calendar</CardTitle>
                </div>
              <CardDescription>Upcoming webinars and sessions.</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={new Date()}
                className="rounded-md border p-0"
              />
            </CardContent>
          </Card>
        </div>
        <div className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                  <Star className="h-6 w-6 text-primary" />
                  <CardTitle className="font-headline">Recommended Courses</CardTitle>
                </div>
              <CardDescription>Expand your horizons with these popular courses.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Link href="/courses" className="group">
                <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                  <Image src="https://placehold.co/600x400.png" data-ai-hint="stoic statue" width={600} height={400} alt="The Stoic Mindset" className="h-40 w-full object-cover"/>
                  <div className="p-4">
                    <h3 className="font-semibold group-hover:text-primary">The Stoic Mindset</h3>
                    <p className="text-sm text-muted-foreground mt-1">Learn ancient wisdom for modern challenges.</p>
                  </div>
                </Card>
              </Link>
              <Link href="/courses" className="group">
                <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                  <Image src="https://placehold.co/600x400.png" data-ai-hint="team collaboration" width={600} height={400} alt="Leadership that Inspires" className="h-40 w-full object-cover"/>
                  <div className="p-4">
                    <h3 className="font-semibold group-hover:text-primary">Leadership that Inspires</h3>
                    <p className="text-sm text-muted-foreground mt-1">Become the leader others want to follow.</p>
                  </div>
                </Card>
              </Link>
              <Link href="/courses" className="group">
                <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                  <Image src="https://placehold.co/600x400.png" data-ai-hint="social media feed" width={600} height={400} alt="Viral Wisdom: Meme Magic" className="h-40 w-full object-cover"/>
                  <div className="p-4">
                    <h3 className="font-semibold group-hover:text-primary">Viral Wisdom: Meme Magic</h3>
                    <p className="text-sm text-muted-foreground mt-1">Explore the power of modern communication.</p>
                  </div>
                </Card>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
