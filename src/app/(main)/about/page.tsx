import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-16 animate-fade-in">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">About GehGeh</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          The mind and mission behind the movement.
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div className="flex items-center justify-center">
          <Image
            src="https://placehold.co/600x600.png"
            alt="GehGeh"
            width={500}
            height={500}
            className="rounded-xl object-cover shadow-lg"
            data-ai-hint="wise man portrait"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-headline text-3xl font-bold">The Man, The Myth, The Legend</h2>
          <p className="mt-4 text-muted-foreground">
            GehGeh, a visionary thinker and charismatic leader, rose from humble beginnings to become a global icon of wisdom and positive change. His journey began with a simple yet profound realization: true success is not measured by material wealth, but by the depth of one's understanding and the positive impact one has on the world.
          </p>
          <p className="mt-4 text-muted-foreground">
            Through years of study, meditation, and real-world application, GehGeh developed a unique philosophy that blends ancient wisdom with modern insights. His teachings have inspired millions to break free from limiting beliefs, pursue their passions, and create lives of purpose and joy.
          </p>
          <h3 className="font-headline mt-8 text-2xl font-bold">Our Mission</h3>
          <p className="mt-4 text-muted-foreground">
            At GehGeh University, our mission is to make profound wisdom accessible to all. We are committed to providing a transformative educational experience that empowers individuals to cultivate their minds, enrich their spirits, and become catalysts for positive change in their communities and beyond. We believe that by unlocking the potential within each person, we can collectively create a more enlightened and compassionate world.
          </p>
        </div>
      </div>

      <div className="mt-24">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Contact Us</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Have questions or want to collaborate? We'd love to hear from you.
          </p>
        </div>
        <Card className="mx-auto max-w-2xl">
          <CardContent className="pt-6">
            <form className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Subject of your message" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Your message..." rows={5} />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}