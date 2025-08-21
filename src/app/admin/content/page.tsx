
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Trash2 } from "lucide-react";

const examQuestionsJson = `[
  {
    "question": "According to Professor GehGeh (2025) what is the study of toto?",
    "options": [
      "The study of female anatomy",
      "The socio-economic impact of relationships",
      "A metaphorical concept for value exchange",
      "The art of advanced gbimology"
    ],
    "answer": "A metaphorical concept for value exchange"
  },
  {
    "question": "What is the study of Gbiminology?",
    "options": [
      "The study of powerful verbal expressions",
      "The science of creating a financial ambiance",
      "The analysis of 'muguism'",
      "The art of making a memorable impact"
    ],
    "answer": "The art of making a memorable impact"
  },
  {
    "question": "Who is a 'SaidaBoj'?",
    "options": [
      "A successful entrepreneur",
      "A respected community leader",
      "A symbolic representation of a life without wisdom",
      "A student of GehGeh University"
    ],
    "answer": "A symbolic representation of a life without wisdom"
  },
  {
    "question": "What is the response to give a lady that asks you to pay unnecessary bills?",
    "options": [
      "Pay it to show love",
      "\\"I don't have money\\"",
      "\\"No Dey Waste Time\\"",
      "Ask her to pay it instead"
    ],
    "answer": "\\"No Dey Waste Time\\""
  },
  {
    "question": "According to Professor Gehgeh, Toto na ___________ for UK.",
    "options": [
      "Asset",
      "Liability",
      "Investment",
      "Currency"
    ],
    "answer": "Liability"
  },
  {
    "question": "What does ROI stand for in the context of GehGeh's teachings?",
    "options": [
        "Return on Investment",
        "Rate of Inflation",
        "Risk of Involvement",
        "Reality of Income"
    ],
    "answer": "Return on Investment"
  },
  {
    "question": "Which of these is a sign 'you dey mumu dey follow woman'?",
    "options": [
        "She encourages your personal growth",
        "You consistently abandon your plans to please her",
        "She respects your financial boundaries",
        "You both have mutual, open communication"
    ],
    "answer": "You consistently abandon your plans to please her"
  },
  {
    "question": "What is 'Toto Currency'?",
    "options": [
        "A new form of cryptocurrency",
        "A system of bartering goods for services",
        "The exchange of non-monetary value in relationships",
        "A government-issued legal tender"
    ],
    "answer": "The exchange of non-monetary value in relationships"
  },
  {
    "question": "What is a primary reason women might dislike DNA tests, according to course teachings?",
    "options": [
        "It is against their cultural beliefs",
        "It challenges the established trust in a relationship",
        "Fear of revealing inconvenient truths about paternity",
        "They are too expensive to be practical"
    ],
    "answer": "Fear of revealing inconvenient truths about paternity"
  },
  {
    "question": "The term 'Almajiri' (online and offline) refers to someone who is:",
    "options": [
        "A spiritual guide",
        "A successful business person",
        "A person who begs or is over-reliant on others",
        "A skilled artisan"
    ],
    "answer": "A person who begs or is over-reliant on others"
  },
  {
    "question": "One of the key steps for confirmation after having a baby in Nigeria is:",
    "options": [
        "Hosting a large naming ceremony",
        "A paternity DNA test",
        "Registering the birth with the government",
        "Opening a trust fund for the child"
    ],
    "answer": "A paternity DNA test"
  },
  {
    "question": "A demerit of toto in a 'gbim' condition is:",
    "options": [
        "It leads to financial stability",
        "It strengthens emotional connection",
        "It creates unforeseen long-term liabilities",
        "It guarantees personal happiness"
    ],
    "answer": "It creates unforeseen long-term liabilities"
  },
  {
    "question": "A disadvantage of dating a student, as discussed in the course, is:",
    "options": [
        "They have too much free time",
        "They are often more mature",
        "Potential financial instability and dependency",
        "They are not ambitious"
    ],
    "answer": "Potential financial instability and dependency"
  },
  {
    "question": "The term 'Olosho/Ashawo' is explained in the course as relating to:",
    "options": [
        "A respected profession",
        "A type of traditional dance",
        "Transactional relationships lacking genuine connection",
        "A female community leader"
    ],
    "answer": "Transactional relationships lacking genuine connection"
  },
  {
    "question": "The term 'Dodoyo' is used to describe:",
    "options": [
        "A wise elder",
        "A type of local food",
        "A foolish or easily deceived person",
        "A traditional festival"
    ],
    "answer": "A foolish or easily deceived person"
  }
]`;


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


        {/* Exam Questions */}
        <Card>
          <CardHeader>
            <CardTitle>Exam Questions</CardTitle>
            <CardDescription>
              Manage the questions for the main university exam. Edit the JSON below to add or change questions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="exam-questions">Exam Questions (JSON format)</Label>
              <Textarea
                id="exam-questions"
                rows={20}
                defaultValue={examQuestionsJson}
              />
            </div>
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
