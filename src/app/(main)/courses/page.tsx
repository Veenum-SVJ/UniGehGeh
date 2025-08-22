
"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpen, AlertOctagon, TrendingUp, HeartHandshake, Zap, ShieldCheck, Gem, BarChart2, PlayCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/firebase";
import { collection, getDocs, writeBatch, doc, DocumentData } from "firebase/firestore";
import { useEffect, useState } from "react";
import { initialCourses } from "@/lib/courses";
import { Skeleton } from "@/components/ui/skeleton";

const MEDIA_STORAGE_KEY = 'gehgeh_media_items';

const iconComponents: { [key: string]: React.ElementType } = {
  Zap,
  HeartHandshake,
  BarChart2,
  AlertOctagon,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  Gem,
};

type Course = {
  id: string;
  title: string;
  description: string;
  duration: string;
  icon: string;
  videoUrl: string;
  videoHint: string;
  exam: { question: string; options: string[]; answer: string; }[];
};

type MediaItem = {
    location: string;
    url: string;
};


export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getCourses() {
        setLoading(true);
        try {
            const coursesCollection = collection(db, "courses");
            const querySnapshot = await getDocs(coursesCollection);
            let fetchedCourses: DocumentData[] = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            if (fetchedCourses.length === 0) {
                console.log("No courses found, seeding initial data from courses page...");
                const batch = writeBatch(db);
                initialCourses.forEach(course => {
                    const courseRef = doc(db, "courses", course.id);
                    batch.set(courseRef, course);
                });
                await batch.commit();
                console.log("Initial data seeded.");
                fetchedCourses = initialCourses;
            }

            const savedMedia = localStorage.getItem(MEDIA_STORAGE_KEY);
            const mediaItems: MediaItem[] = savedMedia ? JSON.parse(savedMedia) : [];
            
            const coursesWithImages = fetchedCourses.map(course => {
                const media = mediaItems.find(item => item.location === course.title);
                return { ...course, videoUrl: media?.url || course.videoUrl } as Course;
            });
            setCourses(coursesWithImages);

        } catch (error) {
            console.error("Failed to load courses or media", error);
            // Fallback to initial courses if there's an error
            const savedMedia = localStorage.getItem(MEDIA_STORAGE_KEY);
            const mediaItems: MediaItem[] = savedMedia ? JSON.parse(savedMedia) : [];
             const coursesWithImages = initialCourses.map(course => {
                const media = mediaItems.find(item => item.location === course.title);
                return { ...course, videoUrl: media?.url || course.videoUrl } as Course;
            });
            setCourses(coursesWithImages);
        } finally {
            setLoading(false);
        }
    }
    getCourses();
  }, []);

  if (loading) {
    return (
        <div className="container py-12 md:py-16">
           <div className="mb-12 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Course Catalog</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Please wait while we fetch the latest knowledge.
            </p>
          </div>
           <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <Skeleton className="h-56 w-full" />
                <CardHeader>
                  <Skeleton className="h-8 w-3/4" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6 mt-2" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
    )
  }

  return (
    <div className="container py-12 md:py-16 animate-fade-in">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Course Catalog</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Invest in yourself. Choose from our curated selection of courses designed for growth and success.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const Icon = iconComponents[course.icon] || BookOpen;
          return (
            <Card key={course.id} className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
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
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{course.description}</CardDescription>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4">
                <div className="flex w-full justify-start text-sm text-muted-foreground">
                  <Badge variant="outline" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </Badge>
                </div>
                <Button asChild className="w-full">
                  <Link href="/enroll">Enroll Now</Link>
                </Button>
              </CardFooter>
            </Card>
          )}
        )}
      </div>
    </div>
  );
}
