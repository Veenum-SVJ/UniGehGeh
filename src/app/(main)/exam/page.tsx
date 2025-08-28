
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, CheckCircle, XCircle, Award, User, GraduationCap, ArrowRight, UploadCloud, X, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateIdCard, GenerateIdCardOutput } from "@/ai/flows/generate-id-card-flow";
import { Progress } from "@/components/ui/progress";
import { Certificate } from "@/components/certificate";
import { Logo } from "@/components/logo";
import { initialCourses } from "@/lib/courses";
import { toPng } from 'html-to-image';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


type Question = {
  question: string;
  options: string[];
  answer: string;
  courseId?: string;
  courseTitle?: string;
};

type Course = {
  id: string;
  title: string;
  exam: Question[];
};

type ExamStep = "id" | "select" | "quiz" | "result";

type CourseResult = {
    title: string;
    grade: string;
};


export default function ExamPage() {
  const { toast } = useToast();
  const idCardRef = useRef<HTMLDivElement>(null);
  const certificateRef = useRef<HTMLDivElement>(null);

  // Overall state
  const [step, setStep] = useState<ExamStep>("id");
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);

  // Step 1: ID Card
  const [studentName, setStudentName] = useState("");
  const [studentLevel, setStudentLevel] = useState("");
  const [studentDob, setStudentDob] = useState("");
  const [studentSex, setStudentSex] = useState("");
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [isGeneratingId, setIsGeneratingId] = useState(false);
  const [idCard, setIdCard] = useState<GenerateIdCardOutput | null>(null);

  // Step 2: Course Selection
  const [selectedCourses, setSelectedCourses] = useState<Course[]>([]);

  // Step 3: Quiz
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  
  // Step 4: Results
  const [courseResults, setCourseResults] = useState<CourseResult[]>([]);
  const [isGeneratingCertificate, setIsGeneratingCertificate] = useState(false);
  const [certificateReady, setCertificateReady] = useState(false);


  useEffect(() => {
    // Load courses from the local file instead of fetching from Firestore
    setLoadingCourses(true);
    const coursesWithExams = initialCourses.filter(c => c.exam && c.exam.length > 0) as Course[];
    setAllCourses(coursesWithExams);
    setLoadingCourses(false);
  }, []);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoDataUri(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdCardGeneration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !studentLevel || !photoDataUri || !studentDob || !studentSex) return;
    setIsGeneratingId(true);
    setIdCard(null);
    try {
      const result = await generateIdCard({ name: studentName, level: studentLevel, photoDataUri });
      setIdCard(result);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Could not generate ID card. Please try again.", variant: "destructive" });
    } finally {
      setIsGeneratingId(false);
    }
  };

  const handleCourseSelection = (courseId: string) => {
    setSelectedCourses(prev => {
      const course = allCourses.find(c => c.id === courseId);
      if (!course) return prev;
      if (prev.some(c => c.id === courseId)) {
        return prev.filter(c => c.id !== courseId);
      } else {
        return [...prev, course];
      }
    });
  };

  const startQuiz = () => {
    const questions = selectedCourses.flatMap(c => 
        c.exam.map(q => ({...q, courseId: c.id, courseTitle: c.title}))
    );
    setExamQuestions(questions);
    setAnswers(new Array(questions.length).fill(""));
    setStep("quiz");
  };

  const calculateResults = (finalAnswers: string[]) => {
      const getGrade = (score: number) => {
          if (score >= 90) return 'A1';
          if (score >= 80) return 'B2';
          if (score >= 70) return 'B3';
          if (score >= 60) return 'C4';
          if (score >= 50) return 'C5';
          if (score >= 45) return 'C6';
          if (score >= 40) return 'D7';
          if (score >= 35) return 'E8';
          return 'F9';
      }

      const resultsByCourse = selectedCourses.map(course => {
          const courseQuestions = examQuestions.filter(q => q.courseId === course.id);
          const courseQuestionIndices = courseQuestions.map(q => examQuestions.indexOf(q));
          
          let correct = 0;
          courseQuestionIndices.forEach(qIndex => {
              if (finalAnswers[qIndex] === examQuestions[qIndex].answer) {
                  correct++;
              }
          });

          const score = (correct / course.exam.length) * 100;
          return {
              title: course.title,
              grade: getGrade(score),
          };
      });

      setCourseResults(resultsByCourse);
      setStep("result");
  }

  const handleSubmitAnswer = () => {
    if (isCorrect !== null) return;

    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedAnswer;
    setAnswers(newAnswers);
    
    const isAnswerCorrect = selectedAnswer === examQuestions[currentQuestionIndex].answer;
    setIsCorrect(isAnswerCorrect);

    setTimeout(() => {
      setIsCorrect(null);
      setSelectedAnswer("");

      if (currentQuestionIndex < examQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        // Exam finished, calculate results
        calculateResults(newAnswers);
      }
    }, 1500);
  };
  
  const handleGenerateCertificate = async () => {
    if (!idCard) return;
    setIsGeneratingCertificate(true);
    // Simulate generation time
    setTimeout(() => {
        setCertificateReady(true);
        setIsGeneratingCertificate(false);
    }, 2000);
  }

  const handleDownloadIdCard = () => {
    if (!idCardRef.current) return;
    toPng(idCardRef.current, { 
      cacheBust: true, 
      pixelRatio: 2,
      fetchRequestInit: { mode: 'cors', cache: 'no-cache' }
     })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `UNIGEHGEH-ID-Card-${studentName.replace(/\s+/g, '-')}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error(err);
        toast({ title: "Error", description: "Could not download ID card.", variant: "destructive" });
      });
  };
  
  const handleDownloadCertificate = () => {
    if (!certificateRef.current) {
        toast({ title: "Error", description: "Certificate element not found.", variant: "destructive" });
        return;
    };
    toPng(certificateRef.current, { 
      cacheBust: true, 
      pixelRatio: 2,
      fetchRequestInit: { mode: 'cors', cache: 'no-cache' }
    })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `UNIGEHGEH-Certificate-of-Achievement.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error("Certificate download failed", err);
        toast({ title: "Error", description: "Could not download certificate.", variant: "destructive" });
      });
  };

  const restartExam = () => {
    setStep("id");
    setStudentName("");
    setStudentLevel("");
    setStudentDob("");
    setStudentSex("");
    setPhotoDataUri(null);
    setIdCard(null);
    setSelectedCourses([]);
    setExamQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer("");
    setAnswers([]);
    setCourseResults([]);
    setCertificateReady(false);
  };
  
  const renderStep = () => {
    switch (step) {
      case "id":
        return (
          <Card className="max-w-2xl mx-auto non-printable">
            <CardHeader>
              <CardTitle className="font-headline text-center flex items-center justify-center gap-2">
                <User /> Generate Your Student ID
              </CardTitle>
              <CardDescription className="text-center">Before you begin, create your official UNIGEHGEH student ID.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleIdCardGeneration} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="e.g., Bayo Adekunle" value={studentName} onChange={e => setStudentName(e.target.value)} required disabled={isGeneratingId} />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="level">Level</Label>
                  <Input id="level" placeholder="e.g., 100 Level" value={studentLevel} onChange={e => setStudentLevel(e.target.value)} required disabled={isGeneratingId} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input id="dob" type="date" value={studentDob} onChange={e => setStudentDob(e.target.value)} required disabled={isGeneratingId} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sex">Sex</Label>
                    <Select onValueChange={setStudentSex} value={studentSex} required disabled={isGeneratingId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select sex" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="photo-upload">Upload Your ID Photo</Label>
                    <div className="flex items-center justify-center w-full">
                         <Label htmlFor="photo-upload" className="relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-background">
                            {photoDataUri ? (
                                <>
                                    <Image src={photoDataUri} alt="ID Photo Preview" layout="fill" className="object-contain rounded-lg p-2" />
                                     <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6 bg-slate-800/50 hover:bg-slate-800" onClick={(e) => { e.preventDefault(); setPhotoDataUri(null)}}>
                                        <X className="h-4 w-4 text-white" />
                                    </Button>
                                </>
                            ) : (
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span></p>
                                    <p className="text-xs text-muted-foreground">PNG, JPG, or JPEG</p>
                                </div>
                            )}
                         </Label>
                    </div>
                    <Input id="photo-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/jpg" required disabled={isGeneratingId} />
                </div>
                <Button type="submit" className="w-full" disabled={isGeneratingId || !studentName || !studentLevel || !photoDataUri || !studentDob || !studentSex}>
                  {isGeneratingId ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : <>Generate ID</>}
                </Button>
              </form>
              {idCard && (
                <div className="mt-6 text-center animate-fade-in space-y-4">
                    <CardTitle>Your ID Card is Ready!</CardTitle>
                    <div ref={idCardRef}>
                        <Card className="w-64 mx-auto bg-white text-black p-4 border-2 border-primary/50 shadow-lg flex flex-col items-center gap-4 rounded-xl">
                            <div className="text-center">
                                <Logo />
                            </div>
                            <Image src={idCard.imageDataUri} alt="Student ID Photo" width={150} height={150} className="rounded-lg border-4 border-primary object-cover aspect-square" />
                            <div className="text-center space-y-1">
                                <h3 className="font-bold text-xl">{idCard.name}</h3>
                                <p className="text-sm text-slate-600">Level: {idCard.level}</p>
                                <p className="text-sm text-slate-600 font-mono">Matric No: {idCard.matricNumber}</p>
                            </div>
                             <div className="text-center mt-2">
                                 <p className="font-signature text-3xl text-slate-800">{idCard.name}</p>
                                 <hr className="border-slate-500"/>
                                 <p className="text-xs text-slate-500">Signature</p>
                             </div>
                        </Card>
                    </div>
                    <div className="flex gap-4 justify-center">
                        <Button onClick={handleDownloadIdCard} variant="outline">
                            <Download className="mr-2 h-4 w-4" /> Download ID
                        </Button>
                        <Button onClick={() => setStep("select")} >
                            Proceed to Exam <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>
              )}
            </CardContent>
          </Card>
        );
      case "select":
        return (
          <Card className="max-w-2xl mx-auto non-printable">
            <CardHeader>
              <CardTitle className="font-headline text-center flex items-center justify-center gap-2">
                <GraduationCap /> Select Your Exam Courses
              </CardTitle>
              <CardDescription className="text-center">Choose the subjects you want to be tested on.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {loadingCourses ? (
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <p>Loading courses...</p>
                    </div>
                ) : allCourses.length === 0 ? (
                    <p className="text-center text-muted-foreground">No exam courses available at the moment.</p>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allCourses.map(course => (
                    <div key={course.id} className="flex items-center space-x-2 rounded-md border p-4">
                        <Checkbox 
                            id={course.id} 
                            checked={selectedCourses.some(c => c.id === course.id)}
                            onCheckedChange={() => handleCourseSelection(course.id)}
                        />
                        <Label htmlFor={course.id} className="flex-1 cursor-pointer">{course.title}</Label>
                    </div>
                ))}
                </div>
                )}
            </CardContent>
            <CardFooter>
                 <Button onClick={startQuiz} className="w-full" disabled={selectedCourses.length === 0 || loadingCourses}>
                    Start Exam ({selectedCourses.length} {selectedCourses.length === 1 ? 'Course' : 'Courses'})
                 </Button>
            </CardFooter>
          </Card>
        );
      case "quiz":
        if(examQuestions.length === 0) return <p className="non-printable">No questions found for the selected courses.</p>
        const currentQuestion = examQuestions[currentQuestionIndex];
        return (
          <Card className="max-w-2xl mx-auto non-printable">
             <CardHeader>
                <Progress value={((currentQuestionIndex + 1) / examQuestions.length) * 100} className="mb-4" />
                <CardTitle className="font-headline">Question {currentQuestionIndex + 1}/{examQuestions.length}</CardTitle>
                <CardDescription className="font-semibold text-lg">{currentQuestion.question}</CardDescription>
                <p className="text-sm text-muted-foreground">From course: {currentQuestion.courseTitle}</p>
            </CardHeader>
            <CardContent className="space-y-4">
                <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                {currentQuestion.options.map((option) => (
                    <div key={option} className="flex items-center space-x-2 p-3 rounded-md border data-[state=checked]:border-primary data-[state=checked]:bg-primary/5">
                        <RadioGroupItem value={option} id={option} />
                        <Label htmlFor={option} className="cursor-pointer flex-1">{option}</Label>
                    </div>
                ))}
                </RadioGroup>
                <Button onClick={handleSubmitAnswer} disabled={!selectedAnswer || isCorrect !== null} className="w-full">
                    {isCorrect === null ? 'Submit Answer' : isCorrect ? <><CheckCircle /> Correct!</> : <><XCircle /> Incorrect</>}
                </Button>
            </CardContent>
          </Card>
        );
      case "result":
        const passed = courseResults.every(r => r.grade !== 'F9');
        return (
          <div className="space-y-6">
            <Card className="max-w-2xl mx-auto text-center non-printable">
                <CardHeader>
                    <CardTitle className="font-headline">Exam Completed!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <CardDescription>Here are your results for each course:</CardDescription>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left p-4 border rounded-md">
                        {courseResults.map(result => (
                            <div key={result.title} className="flex justify-between items-center p-2 rounded-md bg-muted">
                                <p className="font-semibold">{result.title}</p>
                                <p className={`font-bold text-lg ${result.grade === 'F9' ? 'text-destructive' : 'text-primary'}`}>{result.grade}</p>
                            </div>
                        ))}
                    </div>
                    {passed ? (
                        <p className="text-green-600 font-semibold pt-4">Congratulations! You have passed all your selected courses.</p>
                    ) : (
                        <p className="text-destructive font-semibold pt-4">You did not pass all courses. Please review the material and try again.</p>
                    )}
                    {passed && !certificateReady && (
                        <Button onClick={handleGenerateCertificate} disabled={isGeneratingCertificate}>
                            {isGeneratingCertificate ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Certificate...</> : <><Award className="mr-2 h-4 w-4" /> Get Your Certificate</>}
                        </Button>
                    )}
                </CardContent>
                 <CardFooter className="flex-col gap-4">
                    <Button onClick={restartExam}>Take Another Exam</Button>
                    {certificateReady && (
                        <Button variant="outline" onClick={handleDownloadCertificate}>
                            <Download className="mr-2 h-4 w-4" /> Download Certificate
                        </Button>
                    )}
                </CardFooter>
            </Card>

            {certificateReady && idCard && (
                <div className="animate-fade-in space-y-4 pt-4 printable-area">
                     <div ref={certificateRef} className="bg-white">
                        <Certificate 
                            studentName={idCard.name}
                            courseResults={courseResults}
                            matricNumber={idCard.matricNumber}
                            studentPhoto={idCard.imageDataUri}
                            dob={studentDob}
                            sex={studentSex}
                            session={new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
                        />
                    </div>
                </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="container py-12 md:py-16 animate-fade-in">
        <div className="mb-12 text-center non-printable">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">University Examination</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Prove your wisdom and understanding.
            </p>
        </div>
        <div>
            {renderStep()}
        </div>
    </div>
  );
}
