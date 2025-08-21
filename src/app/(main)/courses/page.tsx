import Image from "next/image";
import Link from "next/link";
import { BookOpen, AlertOctagon, TrendingUp, HeartHandshake, Zap, ShieldCheck, Gem, BarChart2, PlayCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const courses = [
  {
    title: "Gbimology",
    description: "Master the art of making a powerful entrance and leaving a lasting impression. This course covers verbal and non-verbal communication techniques to ensure your presence is felt.",
    duration: "6 Weeks",
    price: "45,000",
    icon: <Zap className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "public speaking",
  },
  {
    title: "Toto Currency: Relationship Economics",
    description: "Understand the intricate dynamics of modern relationships. Learn to differentiate genuine connection from transactional interactions and invest your emotions wisely.",
    duration: "8 Weeks",
    price: "65,000",
    icon: <HeartHandshake className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "couple talking",
  },
  {
    title: "Financial Ambiance",
    description: "Cultivate an environment of prosperity. This course goes beyond budgeting to teach you how to build a mindset and lifestyle that attracts and sustains wealth.",
    duration: "10 Weeks",
    price: "80,000",
    icon: <BarChart2 className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "luxury lifestyle",
  },
  {
    title: "Opuehnology: The Study of 'Muguism'",
    description: "A critical analysis of foolishness and how to avoid it. Develop sharp discernment to identify and protect yourself from scams, bad advice, and deceptive individuals.",
    duration: "8 Weeks",
    price: "50,000",
    icon: <AlertOctagon className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "person thinking",
  },
  {
    title: "Wisdom and Understanding",
    description: "The flagship course of GehGeh University. A deep dive into the core principles of a fulfilling life, covering everything from self-awareness to purpose.",
    duration: "12 Weeks",
    price: "120,000",
    icon: <BookOpen className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "ancient library",
  },
   {
    title: "Baby Mama Escape Route",
    description: "A strategic guide to navigating complex personal relationships and ensuring your future is secure. Learn foresight, negotiation, and boundary-setting.",
    duration: "6 Weeks",
    price: "55,000",
    icon: <ShieldCheck className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "maze escape",
  },
  {
    title: "Poverty Elevation",
    description: "This is not about alleviation, it's about elevation. Learn the practical steps, mindset shifts, and financial discipline required to rise above poverty for good.",
    duration: "10 Weeks",
    price: "75,000",
    icon: <TrendingUp className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "climbing mountain",
  },
  {
    title: "Know Your Worth",
    description: "Build unshakeable self-esteem and confidence. This course empowers you to understand your value, set high standards, and command respect in all areas of your life.",
    duration: "8 Weeks",
    price: "60,000",
    icon: <Gem className="h-8 w-8" />,
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "diamond reflection",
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
                  <span className="font-bold">₦</span>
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
