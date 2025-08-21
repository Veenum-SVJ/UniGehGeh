

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle } from "lucide-react";

const examQuestions = [
  {
    question: "According to GehGeh, what is the first step to financial freedom?",
    options: [
      "Investing in stocks",
      "Creating a budget",
      "Finding a high-paying job",
      "Understanding your mindset",
    ],
    answer: "Understanding your mindset",
  },
  {
    question: "Which course focuses on modern communication and cultural impact?",
    options: [
      "The Art of Persuasion",
      "Viral Wisdom: Meme Magic",
      "The Stoic Mindset",
      "Financial Freedom Blueprint",
    ],
    answer: "Viral Wisdom: Meme Magic",
  },
    {
    question: "What does 'No Dey Waste Time' mean in Nigerian Pidgin?",
    options: [
      "Don't be lazy",
      "Don't waste time",
      "Hurry up",
      "Take your time",
    ],
    answer: "Don't waste time",
  },
];

export default function ExamPage() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const handleNext = () => {
        if (selectedAnswer === examQuestions[currentQuestion].answer) {
            setScore(score + 1);
            setIsCorrect(true);
        } else {
            setIsCorrect(false);
        }
        
        setTimeout(() => {
            setIsCorrect(null);
            setSelectedAnswer("");
            if (currentQuestion < examQuestions.length - 1) {
                setCurrentQuestion(currentQuestion + 1);
            } else {
                setShowResult(true);
            }
        }, 1500);
    };

    const restartExam = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowResult(false);
        setSelectedAnswer("");
    };

  return (
    <div className="container py-12 md:py-16 animate-fade-in">
        <div className="mb-12 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Test Your Wisdom</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            See how much you've learned from GehGeh's teachings.
            </p>
        </div>

        <Card className="max-w-2xl mx-auto">
            {showResult ? (
                <CardContent className="pt-6 text-center">
                    <CardTitle className="mb-4">Exam Completed!</CardTitle>
                    <p className="text-xl mb-4">You scored {score} out of {examQuestions.length}</p>
                    <Button onClick={restartExam}>Try Again</Button>
                </CardContent>
            ) : (
                <>
                <CardHeader>
                    <CardTitle className="font-headline">Question {currentQuestion + 1}/{examQuestions.length}</CardTitle>
                    <CardDescription>{examQuestions[currentQuestion].question}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                    {examQuestions[currentQuestion].options.map((option) => (
                        <div key={option} className="flex items-center space-x-2">
                            <RadioGroupItem value={option} id={option} />
                            <Label htmlFor={option} className="cursor-pointer">{option}</Label>
                        </div>
                    ))}
                    </RadioGroup>
                    <Button onClick={handleNext} disabled={!selectedAnswer || isCorrect !== null} className="w-full">
                        {isCorrect === null ? 'Submit' : isCorrect ? <CheckCircle /> : <XCircle />}
                    </Button>
                </CardContent>
                </>
            )}
        </Card>
    </div>
  );
}
