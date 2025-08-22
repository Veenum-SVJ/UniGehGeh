
'use server';
/**
 * @fileOverview An AI flow for generating a student certificate.
 *
 * - generateCertificate - A function that creates a personalized certificate of completion.
 * - GenerateCertificateInput - The input type for the generateCertificate function.
 * - GenerateCertificateOutput - The return type for the generateCertificate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateCertificateInputSchema = z.object({
  studentName: z.string().describe("The name of the student to appear on the certificate."),
  courses: z.array(z.string()).describe("A list of course titles the student has completed."),
  score: z.number().describe("The final score or percentage achieved by the student."),
  date: z.string().describe("The date of completion for the certificate."),
});
export type GenerateCertificateInput = z.infer<typeof GenerateCertificateInputSchema>;

const GenerateCertificateOutputSchema = z.object({
  certificateDataUri: z.string().describe("The AI-generated certificate image, as a data URI."),
});
export type GenerateCertificateOutput = z.infer<typeof GenerateCertificateOutputSchema>;


export async function generateCertificate(input: GenerateCertificateInput): Promise<GenerateCertificateOutput> {
  return generateCertificateFlow(input);
}


const generateCertificateFlow = ai.defineFlow(
  {
    name: 'generateCertificateFlow',
    inputSchema: GenerateCertificateInputSchema,
    outputSchema: GenerateCertificateOutputSchema,
  },
  async (input) => {
    
    // This flow is now a placeholder as we are using a React component template.
    // In a real scenario, this could still be used to log certificate generation
    // or perform other backend tasks.
    
    // We return an empty string as the frontend handles the display.
    return {
        certificateDataUri: "",
    };
  }
);
