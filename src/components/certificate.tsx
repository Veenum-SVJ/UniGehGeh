
import React from 'react';
import { Logo } from './logo';
import Image from 'next/image';

interface CourseResult {
  title: string;
  grade: string;
}

interface CertificateProps {
  studentName: string;
  courseResults: CourseResult[];
  matricNumber: string;
  studentPhoto: string;
  dob: string;
  sex: string;
  session: string;
}

export const Certificate: React.FC<CertificateProps> = ({ studentName, courseResults, matricNumber, studentPhoto, dob, sex, session }) => {
    
  const certificateNumber = `CERT-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="bg-white text-black border-4 border-black rounded-lg shadow-2xl p-6 max-w-3xl mx-auto font-sans relative overflow-hidden" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <Logo className="w-1/2 h-1/2" />
        </div>

        <div className="relative z-10">
            <div className="text-center mb-4 border-b-2 border-black pb-2">
                <div className="flex justify-center items-center gap-4">
                    <Logo className="w-24 h-auto" />
                    <div>
                        <h1 className="text-2xl font-extrabold uppercase">GehGeh University of Wisdom and Understanding</h1>
                        <h2 className="text-lg font-bold uppercase">(UNIGEHGEH)</h2>
                    </div>
                </div>
                <p className="text-md font-semibold mt-2">Certificate of Satirical Achievement</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="col-span-2 space-y-2 text-sm">
                    <div className="grid grid-cols-2">
                        <p className="font-bold">NAME OF STUDENT:</p>
                        <p className="font-mono">{studentName.toUpperCase()}</p>
                    </div>
                    <div className="grid grid-cols-2">
                        <p className="font-bold">DATE OF BIRTH:</p>
                        <p className="font-mono">{new Date(dob).toLocaleDateString('en-GB')}</p>
                    </div>
                    <div className="grid grid-cols-2">
                        <p className="font-bold">SEX:</p>
                        <p className="font-mono">{sex.toUpperCase()}</p>
                    </div>
                    <div className="grid grid-cols-2">
                        <p className="font-bold">SESSION / YEAR:</p>
                        <p className="font-mono">{session.toUpperCase()}</p>
                    </div>
                     <div className="grid grid-cols-2">
                        <p className="font-bold">FACULTY:</p>
                        <p className="font-mono">STREET SENSE & GEHGEHOLOGY</p>
                    </div>
                </div>
                <div className="flex justify-center items-start">
                    <div className="w-28 h-36 border-2 border-black p-1 bg-gray-200">
                        <Image src={studentPhoto} alt="Student Photo" width={112} height={144} className="object-cover w-full h-full" />
                    </div>
                </div>
            </div>

            <div className="mb-4">
                <table className="w-full text-sm border-collapse border border-black">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border border-black p-1 font-bold">SUBJECT</th>
                            <th className="border border-black p-1 font-bold">GRADE</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courseResults.map((result, index) => (
                            <tr key={index}>
                                <td className="border border-black p-1 font-mono">{result.title.toUpperCase()}</td>
                                <td className="border border-black p-1 text-center font-mono">{result.grade}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-between items-end mt-6 text-sm">
                <div className="space-y-1">
                    <p><span className="font-bold">Subjects Recorded:</span> <span className="font-mono">{courseResults.length}</span></p>
                    <p><span className="font-bold">Matric No:</span> <span className="font-mono">{matricNumber}</span></p>
                    <p><span className="font-bold">Certificate No:</span> <span className="font-mono">{certificateNumber}</span></p>
                </div>
                <div className="text-center">
                    <p className="font-signature text-2xl" style={{ fontFamily: "'Dancing Script', cursive" }}>O. O. Prosper</p>
                    <hr className="border-black"/>
                    <p className="text-xs font-bold">Vice Chancellor of Ojahigo Ogenegehgeh Prosper</p>
                </div>
                <div className="w-20 h-20 flex items-center justify-center">
                    {/* Placeholder for a seal */}
                     <div className="w-16 h-16 rounded-full border-2 border-black flex items-center justify-center text-xs text-center font-bold">
                        UNIGEHGEH OFFICIAL SEAL
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};
