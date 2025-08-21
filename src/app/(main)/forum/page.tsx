import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ThumbsUp, MessageSquare, Share2 } from "lucide-react";
import MemeGeneratorClient from "./meme-generator-client";

const forumPosts = [
  {
    author: "EnlightenedStudent",
    avatar: "https://placehold.co/40x40.png",
    fallback: "ES",
    title: "How 'The Art of Persuasion' helped me get a promotion!",
    content: "I just wanted to share a huge win! After taking the persuasion course, I completely changed how I present my ideas at work. Last week, I pitched a new project to management and they loved it. I even got offered a senior position! The techniques are pure gold. Thank you, GehGeh!",
    likes: 128,
    comments: 15,
  },
  {
    author: "MemeMasterMike",
    avatar: "https://placehold.co/40x40.png",
    fallback: "MM",
    title: "Viral Wisdom is no joke!",
    content: "The Meme Magic course is so much more than just funny pictures. It's a deep dive into modern culture and communication. I've started a small positive-news page on social media and it's already getting amazing engagement. This stuff works!",
    likes: 256,
    comments: 42,
  },
];

export default function ForumPage() {
  return (
    <div className="container py-12 md:py-16 animate-fade-in">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Community Forum</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Share your wisdom, ask questions, and connect with fellow seekers of understanding.
        </p>
      </div>
      
      <MemeGeneratorClient />

      <div className="mt-16">
        <h2 className="font-headline text-2xl font-bold mb-6">Recent Discussions</h2>
        <div className="space-y-6">
          {forumPosts.map((post, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={post.avatar} />
                    <AvatarFallback>{post.fallback}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="font-headline text-lg">{post.title}</CardTitle>
                    <CardDescription>by {post.author}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{post.content}</p>
              </CardContent>
              <CardFooter className="flex items-center gap-6 text-sm text-muted-foreground">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4" /> {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" /> {post.comments}
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" /> Share
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
