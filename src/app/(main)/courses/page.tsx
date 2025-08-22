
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

const MEDIA_STORAGE_KEY = 'gehgeh_media_items';

const initialCourses = [
  {
    id: "gbimology",
    title: "Gbimology",
    description: "Master the art of making a powerful entrance and leaving a lasting impression. This course covers verbal and non-verbal communication techniques to ensure your presence is felt.",
    duration: "6 Weeks",
    icon: "Zap",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "public speaking",
    exam: [
        {
            question: "What is the core principle of Gbimology?",
            options: ["Speaking loudly", "Making a memorable impact", "Using complex vocabulary", "Arriving late"],
            answer: "Making a memorable impact"
        },
        {
            question: "In the context of Gbimology, what is 'presence'?",
            options: ["A gift", "Being physically there", "The aura and influence you command", "A social media status"],
            answer: "The aura and influence you command"
        }
    ]
  },
  {
    id: "toto-currency",
    title: "Toto Currency",
    description: "Understand the intricate dynamics of modern relationships. Learn to differentiate genuine connection from transactional interactions and invest your emotions wisely.",
    duration: "8 Weeks",
    icon: "HeartHandshake",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "couple talking",
    exam: [
        {
            question: "What does 'Toto Currency' metaphorically represent?",
            options: ["A new cryptocurrency", "The value and energy exchanged in a relationship", "A form of payment", "A woman's bank account"],
            answer: "The value and energy exchanged in a relationship"
        },
        {
            question: "What is a key indicator of a 'transactional interaction'?",
            options: ["Mutual respect", "Shared goals", "Affection is conditional on financial gain", "Emotional support"],
            answer: "Affection is conditional on financial gain"
        }
    ]
  },
  {
    id: "financial-ambiance",
    title: "Financial Ambiance",
    description: "Cultivate an environment of prosperity. This course goes beyond budgeting to teach you how to build a mindset and lifestyle that attracts and sustains wealth.",
    duration: "10 Weeks",
    icon: "BarChart2",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "luxury lifestyle",
    exam: [
        {
            question: "Financial Ambiance is primarily about your...?",
            options: ["Savings account balance", "Credit card limit", "Mindset and lifestyle", "Monthly income"],
            answer: "Mindset and lifestyle"
        },
        {
            question: "Which of these is NOT a principle of Financial Ambiance?",
            options: ["Abundance mindset", "Displaying wealth for validation", "Value creation", "Disciplined spending"],
            answer: "Displaying wealth for validation"
        }
    ]
  },
  {
    id: "opuehnology",
    title: "Opuehnology",
    description: "A critical analysis of foolishness and how to avoid it. Develop sharp discernment to identify and protect yourself from scams, bad advice, and deceptive individuals.",
    duration: "8 Weeks",
    icon: "AlertOctagon",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "person thinking",
    exam: [
        {
            question: "Opuehnology is the study of avoiding...?",
            options: ["Hard work", "Relationships", "Foolishness", "Success"],
            answer: "Foolishness"
        },
        {
            question: "A key skill taught in Opuehnology is...?",
            options: ["Public speaking", "Financial accounting", "Discernment", "Social media marketing"],
            answer: "Discernment"
        }
    ]
  },
  {
    id: "wisdom-and-understanding",
    title: "Wisdom and Understanding",
    description: "The flagship course of GehGeh University. A deep dive into the core principles of a fulfilling life, covering everything from self-awareness to purpose.",
    duration: "12 Weeks",
    icon: "BookOpen",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "ancient library",
    exam: [
        {
            question: "What is the primary difference between wisdom and knowledge?",
            options: ["Wisdom is knowing what to do, knowledge is knowing facts", "They are the same", "Knowledge is for scientists", "Wisdom is inherited"],
            answer: "Wisdom is knowing what to do, knowledge is knowing facts"
        },
        {
            question: "The flagship course emphasizes that a fulfilling life starts with...?",
            options: ["A high-paying job", "Self-awareness", "A large social circle", "Owning property"],
            answer: "Self-awareness"
        }
    ]
  },
   {
    id: "baby-mama-escape-route",
    title: "Baby Mama Escape Route",
    description: "A strategic guide to navigating complex personal relationships and ensuring your future is secure. Learn foresight, negotiation, and boundary-setting.",
    duration: "6 Weeks",
    icon: "ShieldCheck",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "maze escape",
    exam: [
        {
            question: "The 'Baby Mama Escape Route' focuses on...?",
            options: ["Avoiding responsibility", "Strategic planning and boundary setting", "Legal loopholes", "Running away"],
            answer: "Strategic planning and boundary setting"
        },
        {
            question: "Which skill is crucial in this course?",
            options: ["Arguing effectively", "Foresight and negotiation", "Ignoring problems", "Making promises"],
            answer: "Foresight and negotiation"
        }
    ]
  },
  {
    id: "poverty-elevation",
    title: "Poverty Elevation",
    description: "This is not about alleviation, it's about elevation. Learn the practical steps, mindset shifts, and financial discipline required to rise above poverty for good.",
    duration: "10 Weeks",
    icon: "TrendingUp",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "climbing mountain",
    exam: [
        {
            question: "Poverty Elevation focuses on 'elevation', not 'alleviation'. What's the difference?",
            options: ["One is temporary relief, the other is a permanent rise", "They are the same", "Alleviation is better", "Elevation is only for the rich"],
            answer: "One is temporary relief, the other is a permanent rise"
        },
        {
            question: "A key component of Poverty Elevation is...?",
            options: ["Waiting for handouts", "Mindset shifts and financial discipline", "Blaming the system", "Taking high-risk loans"],
            answer: "Mindset shifts and financial discipline"
        }
    ]
  },
  {
    id: "know-your-worth",
    title: "Know Your Worth",
    description: "Build unshakeable self-esteem and confidence. This course empowers you to understand your value, set high standards, and command respect in all areas of your life.",
    duration: "8 Weeks",
    icon: "Gem",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "diamond reflection",
    exam: [
        {
            question: "Knowing your worth allows you to...?",
            options: ["Be arrogant", "Set high standards and command respect", "Look down on others", "Never compromise"],
            answer: "Set high standards and command respect"
        },
        {
            question: "Unshakeable self-esteem is built upon...?",
            options: ["External validation", "Understanding your intrinsic value", "Material possessions", "Other people's opinions"],
            answer: "Understanding your intrinsic value"
        }
    ]
  },
  {
    id: "personal-excellence",
    title: "Personal Excellence",
    description: "Unlock your full potential by cultivating discipline, focus, and a growth mindset. This course provides a framework for continuous self-improvement and achieving peak performance.",
    duration: "10 Weeks",
    icon: "TrendingUp",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "person meditating sunrise",
    exam: [
        {
            question: "What is a key pillar of Personal Excellence?",
            options: ["Inborn talent", "Continuous self-improvement", "External validation", "Luck"],
            answer: "Continuous self-improvement"
        }
    ]
  },
  {
    id: "manipulation-logistics",
    title: "Manipulation Logistics",
    description: "Understand the psychology of influence from a defensive perspective. Learn to recognize, resist, and neutralize manipulative tactics in personal and professional environments.",
    duration: "8 Weeks",
    icon: "ShieldCheck",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "chess game",
    exam: [
        {
            question: "What is the primary goal of studying Manipulation Logistics?",
            options: ["To control others", "To defend against manipulation", "To win arguments", "To sell products"],
            answer: "To defend against manipulation"
        }
    ]
  },
  {
    id: "economics-and-stinginess",
    title: "Economics and Stinginess",
    description: "A pragmatic look at financial discipline. Differentiate between being frugal and being destructively stingy. Master the art of resource management for long-term wealth.",
    duration: "6 Weeks",
    icon: "BarChart2",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "person saving money",
    exam: [
        {
            question: "What is the key difference between frugality and stinginess?",
            options: ["There is no difference", "Frugality is about value, stinginess is about cost", "Frugal people are poor", "Stingy people are rich"],
            answer: "Frugality is about value, stinginess is about cost"
        }
    ]
  },
  {
    id: "how-to-monitor-your-girlfriends",
    title: "How to Monitor Your Girlfriends",
    description: "This course is a masterclass in emotional intelligence and situational awareness within relationships, focusing on trust, communication, and recognizing behavioral patterns.",
    duration: "6 Weeks",
    icon: "HeartHandshake",
    videoUrl: "https://placehold.co/600x400.png",
    videoHint: "couple deep conversation",
    exam: [
        {
            question: "The most effective 'monitoring' in a relationship is based on...?",
            options: ["Checking their phone", "Open communication and trust", "Following them", "Asking their friends"],
            answer: "Open communication and trust"
        }
    ]
  }
];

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
        const coursesCollection = collection(db, "courses");
        const querySnapshot = await getDocs(coursesCollection);

        let fetchedCourses: DocumentData[];

        if (querySnapshot.empty) {
            console.log("No courses found, seeding initial data...");
            const batch = writeBatch(db);
            initialCourses.forEach(course => {
                const courseRef = doc(db, "courses", course.id);
                // The exam field will be included here
                batch.set(courseRef, course);
            });
            await batch.commit();
            console.log("Initial data seeded.");
            fetchedCourses = initialCourses;
        } else {
            fetchedCourses = querySnapshot.docs.map(doc => doc.data());
        }

        try {
            const savedMedia = localStorage.getItem(MEDIA_STORAGE_KEY);
            const mediaItems: MediaItem[] = savedMedia ? JSON.parse(savedMedia) : [];
            
            const coursesWithImages = fetchedCourses.map(course => {
                const media = mediaItems.find(item => item.location === course.title);
                return { ...course, videoUrl: media?.url || course.videoUrl } as Course;
            });
            setCourses(coursesWithImages);

        } catch (error) {
            console.error("Failed to load media for courses", error);
            setCourses(fetchedCourses as Course[]);
        } finally {
            setLoading(false);
        }
    }
    getCourses();
  }, []);

  if (loading) {
    return (
        <div className="container py-12 md:py-16 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Loading Courses...</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Please wait while we fetch the latest knowledge.
            </p>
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
