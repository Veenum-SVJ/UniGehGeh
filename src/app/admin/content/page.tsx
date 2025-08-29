
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Trash2 } from "lucide-react";

export default function AdminContentPage() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real application, you would handle form submission here,
    // like sending data to your backend API.
    toast({
      title: "Content Saved!",
      description: "Your changes have been successfully saved.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Manage Content</h1>
        <p className="text-muted-foreground">'No Dey Waste Time, Update Sharp!' - Edit your website's content here.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Homepage Content */}
        <Card>
          <CardHeader>
            <CardTitle>Homepage Content</CardTitle>
            <CardDescription>
              Update the main headline and introduction on your homepage.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="home-headline">Main Headline</Label>
              <Input id="home-headline" defaultValue="Unlock Your Potential" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="home-subheading">Subheading</Label>
              <Textarea
                id="home-subheading"
                defaultValue="Join GehGeh University and embark on a journey of wisdom, understanding, and personal growth."
              />
            </div>
          </CardContent>
        </Card>

        {/* About Page Content */}
        <Card>
          <CardHeader>
            <CardTitle>About Page Content</CardTitle>
            <CardDescription>
              Edit the biography and mission statement on the "About GehGeh" page.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="about-bio">About GehGeh Biography</Label>
              <Textarea
                id="about-bio"
                rows={5}
                defaultValue="GehGeh, a visionary thinker and charismatic leader, rose from humble beginnings to become a global icon of wisdom and positive change. His journey began with a simple yet profound realization: true success is not measured by material wealth, but by the depth of one's understanding and the positive impact one has on the world."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="about-mission">Our Mission</Label>
              <Textarea
                id="about-mission"
                rows={5}
                defaultValue="At GehGeh University, our mission is to make profound wisdom accessible to all. We are committed to providing a transformative educational experience that empowers individuals to cultivate their minds, enrich their spirits, and become catalysts for positive change in their communities and beyond. We believe that by unlocking the potential within each person, we can collectively create a more enlightened and compassionate world."
              />
            </div>
          </CardContent>
        </Card>
        
        {/* Sponsors Section */}
        <Card>
            <CardHeader>
                <CardTitle>Homepage Sponsors</CardTitle>
                <CardDescription>
                    Manage the sponsor logos that appear on your homepage.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-4">
                    {/* These would be dynamically rendered in a real app */}
                    <div className="flex items-center gap-4">
                        <Input defaultValue="Sponsor 1" className="flex-1" />
                        <Input defaultValue="https://placehold.co/158x48.png" className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                     <div className="flex items-center gap-4">
                        <Input defaultValue="Sponsor 2" className="flex-1" />
                        <Input defaultValue="https://placehold.co/158x48.png" className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                     <div className="flex items-center gap-4">
                        <Input defaultValue="Sponsor 3" className="flex-1" />
                        <Input defaultValue="https://placehold.co/158x48.png" className="flex-1" />
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                </div>
                <Button variant="outline" className="mt-4">Add New Sponsor</Button>
            </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline">Preview Changes</Button>
          <Button type="submit">Save All Changes</Button>
        </div>
      </form>
    </div>
  );
}
