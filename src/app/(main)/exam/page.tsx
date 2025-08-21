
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
  },
  {
    question: "What does ROI stand for in the context of GehGeh's teachings?",
    options: [
        "Return on Investment",
        "Rate of Inflation",
        "Risk of Involvement",
        "Reality of Income"
    ],
    answer: "Return on Investment"
  },
  {
    question: "Which of these is a sign 'you dey mumu dey follow woman'?",
    options: [
        "She encourages your personal growth",
        "You consistently abandon your plans to please her",
        "She respects your financial boundaries",
        "You both have mutual, open communication"
    ],
    answer: "You consistently abandon your plans to please her"
  },
  {
    question: "What is 'Toto Currency'?",
    options: [
        "A new form of cryptocurrency",
        "A system of bartering goods for services",
        "The exchange of non-monetary value in relationships",
        "A government-issued legal tender"
    ],
    answer: "The exchange of non-monetary value in relationships"
  },
  {
    question: "What is a primary reason women might dislike DNA tests, according to course teachings?",
    options: [
        "It is against their cultural beliefs",
        "It challenges the established trust in a relationship",
        "Fear of revealing inconvenient truths about paternity",
        "They are too expensive to be practical"
    ],
    answer: "Fear of revealing inconvenient truths about paternity"
  },
  {
    question: "The term 'Almajiri' (online and offline) refers to someone who is:",
    options: [
        "A spiritual guide",
        "A successful business person",
        "A person who begs or is over-reliant on others",
        "A skilled artisan"
    ],
    answer: "A person who begs or is over-reliant on others"
  },
  {
    question: "One of the key steps for confirmation after having a baby in Nigeria is:",
    options: [
        "Hosting a large naming ceremony",
        "A paternity DNA test",
        "Registering the birth with the government",
        "Opening a trust fund for the child"
    ],
    answer: "A paternity DNA test"
  },
  {
    question: "A demerit of toto in a 'gbim' condition is:",
    options: [
        "It leads to financial stability",
        "It strengthens emotional connection",
        "It creates unforeseen long-term liabilities",
        "It guarantees personal happiness"
    ],
    answer: "It creates unforeseen long-term liabilities"
  },
  {
    question: "A disadvantage of dating a student, as discussed in the course, is:",
    options: [
        "They have too much free time",
        "They are often more mature",
        "Potential financial instability and dependency",
        "They are not ambitious"
    ],
    answer: "Potential financial instability and dependency"
  },
  {
    question: "The term 'Olosho/Ashawo' is explained in the course as relating to:",
    options: [
        "A respected profession",
        "A type of traditional dance",
        "Transactional relationships lacking genuine connection",
        "A female community leader"
    ],
    answer: "Transactional relationships lacking genuine connection"
  },
  {
    question: "The term 'Dodoyo' is used to describe:",
    options: [
        "A wise elder",
        "A type of local food",
        "A foolish or easily deceived person",
        "A traditional festival"
    ],
    answer: "A foolish or easily deceived person"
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
