
import React from 'react';
import { Logo } from './logo';
import { Award } from 'lucide-react';

interface CourseResult {
  title: string;
  grade: string;
}

interface CertificateProps {
  studentName: string;
  courseResults: CourseResult[];
  date: string;
}

export const Certificate: React.FC<CertificateProps> = ({ studentName, courseResults, date }) => {
  return (
    <div className="bg-white text-gray-800 border-4 border-primary/80 rounded-lg shadow-2xl p-8 max-w-2xl mx-auto font-serif relative overflow-hidden">
      <div className="absolute inset-0 bg-repeat bg-center opacity-5" style={{ backgroundImage: "url('/gu-logo-watermark.svg')" }}></div>
      <div className="relative z-10">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
             <Logo />
          </div>
          <h1 className="font-headline text-4xl font-bold text-primary">Certificate of Achievement</h1>
          <p className="text-lg text-muted-foreground mt-2">This certificate is proudly presented to</p>
        </div>

        <div className="text-center my-8">
          <p className="text-5xl font-headline font-extrabold tracking-wider text-gray-900" style={{ fontFamily: "'Dancing Script', cursive" }}>{studentName}</p>
          <div className="w-1/2 h-px bg-gray-300 mx-auto mt-2"></div>
        </div>

        <div className="text-center mb-8">
          <p className="text-lg text-muted-foreground">For successfully completing the following courses with distinction:</p>
          
          <div className="max-w-lg mx-auto mt-4 text-left">
             <ul className="space-y-2">
                 {courseResults.map((result, index) => (
                    <li key={index} className="flex justify-between items-baseline text-md font-semibold text-gray-700 border-b border-gray-200 pb-1">
                        <span>{result.title}</span>
                        <span className="font-bold text-primary">{result.grade}</span>
                    </li>
                 ))}
             </ul>
          </div>
        </div>

        <div className="flex justify-between items-end mt-12">
          <div className="text-center">
             <p className="font-semibold text-lg">{date}</p>
             <div className="w-full h-px bg-gray-400 mx-auto mt-1"></div>
             <p className="text-sm text-gray-600">Date Issued</p>
          </div>
          <div className="text-center">
            <p className="font-semibold text-lg" style={{ fontFamily: "'Dancing Script', cursive" }}>Professor GehGeh</p>
            <div className="w-full h-px bg-gray-400 mx-auto mt-1"></div>
            <p className="text-sm text-gray-600">Chancellor, UNIGEHGEH</p>
          </div>
        </div>
      </div>
    </div>
  );
};
