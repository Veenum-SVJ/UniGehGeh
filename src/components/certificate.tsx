
import React from 'react';
import { Logo } from './logo';
import { Award } from 'lucide-react';

interface CertificateProps {
  studentName: string;
  courses: string[];
  score: number;
  date: string;
}

export const Certificate: React.FC<CertificateProps> = ({ studentName, courses, score, date }) => {
  return (
    <div className="bg-white text-gray-800 border-4 border-primary/80 rounded-lg shadow-2xl p-8 max-w-2xl mx-auto font-serif relative overflow-hidden">
      <div className="absolute inset-0 bg-repeat bg-center opacity-5" style={{ backgroundImage: "url('/gu-logo-watermark.svg')" }}></div>
      <div className="relative z-10">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <Award className="h-16 w-16 text-accent" />
          </div>
          <h1 className="font-headline text-4xl font-bold text-primary">Certificate of Achievement</h1>
          <p className="text-lg text-muted-foreground mt-2">This certificate is proudly presented to</p>
        </div>

        <div className="text-center my-8">
          <p className="text-5xl font-headline font-extrabold tracking-wider text-gray-900" style={{ fontFamily: "'Dancing Script', cursive" }}>{studentName}</p>
          <div className="w-1/2 h-px bg-gray-300 mx-auto mt-2"></div>
        </div>

        <div className="text-center mb-8">
          <p className="text-lg text-muted-foreground">For successfully completing the following courses with an aggregate score of</p>
          <p className="text-4xl font-bold text-primary my-2">{score}%</p>
          <div className="max-w-md mx-auto mt-4">
             <ul className="text-center space-y-1">
                 {courses.map((course, index) => (
                    <li key={index} className="text-md font-semibold text-gray-700">{course}</li>
                 ))}
             </ul>
          </div>
        </div>

        <div className="flex justify-between items-end mt-12">
          <div className="text-center">
             <p className="text-sm text-gray-600">Date Issued</p>
             <p className="font-semibold text-lg">{date}</p>
          </div>
          <div className="text-center">
            <p className="font-semibold text-lg" style={{ fontFamily: "'Dancing Script', cursive" }}>Professor GehGeh</p>
            <div className="w-full h-px bg-gray-400 mx-auto mt-1"></div>
            <p className="text-sm text-gray-600">Chancellor, GehGeh University</p>
          </div>
        </div>
      </div>
    </div>
  );
};
