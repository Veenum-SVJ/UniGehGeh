
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// Import the functions you need from the SDKs you need
import { initializeApp }from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { useEffect } from "react";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA65mWX-SrA-UHI6cf_zA7Is1eBTKO2nVo",
  authDomain: "gehgeh-1dd2e.firebaseapp.com",
  projectId: "gehgeh-1dd2e",
  storageBucket: "gehgeh-1dd2e.firebasestorage.app",
  messagingSenderId: "467130317841",
  appId: "1:467130317841:web:fb0884e458c8f5cddf05b0",
  measurementId: "G-WP4C1KVD1G"
};

const sponsors = [
  { name: "Sponsor 1", logoUrl: "https://placehold.co/158x48.png", hint: "company logo" },
  { name: "Sponsor 2", logoUrl: "https://placehold.co/158x48.png", hint: "company logo" },
  { name: "Sponsor 3", logoUrl: "https://placehold.co/158x48.png", hint: "company logo" },
  { name: "Sponsor 4", logoUrl: "https://placehold.co/158x48.png", hint: "company logo" },
  { name: "Sponsor 5", logoUrl: "https://placehold.co/158x48.png", hint: "company logo" },
]

export default function HomePage() {
  useEffect(() => {
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    if (typeof window !== "undefined") {
      getAnalytics(app);
    }
  }, []);

  return (
    <div className="flex-1 animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
        <video
          src="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4"
          autoPlay
          loop
          playsInline
          className="absolute z-0 h-full w-full object-cover opacity-30"
          muted
        />
        <div className="relative z-10 flex h-full flex-col items-center justify-center bg-background/70 text-center">
          <div className="container px-4 md:px-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-7xl">
              Unlock Your Potential
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Join GehGeh University and embark on a journey of wisdom, understanding, and personal growth.
            </p>
            <blockquote className="mx-auto mt-6 max-w-2xl text-lg italic text-accent md:text-xl font-semibold">
              "Had I know is the last comment of a Fool If to say I know Before"
            </blockquote>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/courses">Explore Courses <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/enroll">Enroll Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Featured Courses</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Hand-picked courses to kickstart your journey to success.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3 text-primary">
                    <BookOpen className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-xl">The Art of Persuasion</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Master communication and influence to achieve your goals.</p>
              </CardContent>
            </Card>
            <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                 <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3 text-primary">
                    <Star className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-xl">Finding Your Inner GehGeh</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Unlock your true potential and live a life of purpose and passion.</p>
              </CardContent>
            </Card>
            <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3 text-primary">
                    <Quote className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-xl">Viral Wisdom: Meme Magic</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Understand the power of modern communication and positive messaging.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What Our Students Say</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Real stories from real students who transformed their lives.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <Quote className="mb-4 h-8 w-8 text-accent" />
                <p className="mb-4 text-muted-foreground">"GehGeh University changed my perspective on everything. I'm more confident and successful than ever before."</p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://placehold.co/40x40.png" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Jane Doe</p>
                    <p className="text-sm text-muted-foreground">Alumni</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Quote className="mb-4 h-8 w-8 text-accent" />
                <p className="mb-4 text-muted-foreground">"The community is so positive and supportive. It's more than a university; it's a family."</p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://placehold.co/40x40.png" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">John Smith</p>
                    <p className="text-sm text-muted-foreground">Current Student</p>
                  </div>
                </div>
              </CardContent>
            </Card>
             <Card>
              <CardContent className="pt-6">
                <Quote className="mb-4 h-8 w-8 text-accent" />
                <p className="mb-4 text-muted-foreground">"The 'Viral Wisdom' course was a game-changer for my online presence. Highly recommended!"</p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://placehold.co/40x40.png" />
                    <AvatarFallback>SA</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Sarah Adams</p>
                    <p className="text-sm text-muted-foreground">Entrepreneur</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

       {/* Sponsors Section */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Proud Sponsors</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We are grateful for the support of our partners in wisdom.
            </p>
          </div>
          <div className="relative grid grid-cols-2 items-center justify-center gap-x-8 gap-y-10 sm:grid-cols-3 md:grid-cols-5">
            {sponsors.map((sponsor) => (
              <div key={sponsor.name} className="flex justify-center">
                <Image src={sponsor.logoUrl} alt={sponsor.name} width={158} height={48} data-ai-hint={sponsor.hint}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Ready to Begin?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Your journey to wisdom and understanding starts now. Don't wait to unlock your true potential.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/enroll">Enroll Today <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
