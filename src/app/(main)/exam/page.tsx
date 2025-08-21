
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle } from "lucide-react";

const examQuestions = [
  {
    question: "According to Professor GehGeh (2025) what is the study of toto?",
    options: [
      "The study of female anatomy",
      "The socio-economic impact of relationships",
      "A metaphorical concept for value exchange",
      "The art of advanced gbimology",
    ],
    answer: "A metaphorical concept for value exchange",
  },
  {
    question: "What is the study of Gbiminology?",
    options: [
      "The study of powerful verbal expressions",
      "The science of creating a financial ambiance",
      "The analysis of 'muguism'",
      "The art of making a memorable impact",
    ],
    answer: "The art of making a memorable impact",
  },
    {
    question: "Who is a 'SaidaBoj'?",
    options: [
      "A successful entrepreneur",
      "A respected community leader",
      "A symbolic representation of a life without wisdom",
      "A student of GehGeh University",
    ],
    answer: "A symbolic representation of a life without wisdom",
  },
  {
    question: "What is the response to give a lady that asks you to pay unnecessary bills?",
    options: [
      "Pay it to show love",
      "\"I don't have money\"",
      "\"No Dey Waste Time\"",
      "Ask her to pay it instead",
    ],
    answer: "\"No Dey Waste Time\"",
  },
  {
    question: "According to Professor Gehgeh, Toto na ___________ for UK.",
    options: [
      "Asset",
      "Liability",
      "Investment",
      "Currency",
    ],
    answer: "Liability",
  }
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
