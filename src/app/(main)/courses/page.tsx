import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, DollarSign, PlayCircle, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const courses = [
  {
    title: "The Art of Persuasion",
    description: "Master the timeless techniques of communication and influence. Learn to articulate your ideas effectively and win over any audience.",
    duration: "8 Weeks",
    price: 499,
    icon: <TrendingUp className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "presentation audience",
  },
  {
    title: "Finding Your Inner GehGeh",
    description: "An introspective journey to unlock your true potential. Discover your passions, define your purpose, and live a life of fulfillment.",
    duration: "12 Weeks",
    price: 799,
    icon: <Star className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "meditation sunrise",
  },
  {
    title: "Viral Wisdom: Meme Magic",
    description: "Explore the power of modern communication. Understand how positive messaging and viral content can shape culture and create impact.",
    duration: "6 Weeks",
    price: 349,
    icon: <PlayCircle className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "social media feed",
  },
  {
    title: "Financial Freedom Blueprint",
    description: "A practical guide to managing your finances, investing wisely, and building sustainable wealth for a secure future.",
    duration: "10 Weeks",
    price: 699,
    icon: <DollarSign className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "investment charts",
  },
  {
    title: "The Stoic Mindset",
    description: "Learn ancient wisdom for modern challenges. Develop resilience, emotional control, and a tranquil mind in the face of adversity.",
    duration: "8 Weeks",
    price: 499,
    icon: <BookOpen className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "stoic statue",
  },
   {
    title: "Leadership that Inspires",
    description: "Become the leader others want to follow. Cultivate empathy, vision, and the skills to motivate teams to achieve greatness.",
    duration: "10 Weeks",
    price: 799,
    icon: <TrendingUp className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "team collaboration",
  },
];

export default function CoursesPage() {
  return (
    <div className="container py-12 md:py-16 animate-fade-in">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Course Catalog</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Invest in yourself. Choose from our curated selection of courses designed for growth and success.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.title} className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
            <div className="relative">
              <Image
                src={course.videoUrl}
                alt={`Preview for ${course.title}`}
                width={600}
                height={400}
                className="h-56 w-full object-cover"
                data-ai-hint={course.videoHint}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <PlayCircle className="h-16 w-16 text-white/80" />
              </div>
            </div>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  {course.icon}
                </div>
                <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{course.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4">
              <div className="flex w-full justify-between text-sm text-muted-foreground">
                 <Badge variant="outline" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {course.duration}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  {course.price}
                </Badge>
              </div>
              <Button asChild className="w-full">
                <Link href="/enroll">Enroll Now</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
