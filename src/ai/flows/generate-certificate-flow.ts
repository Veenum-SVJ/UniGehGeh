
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

export const GenerateCertificateInputSchema = z.object({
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
    
    const courseList = input.courses.map(course => `- ${course}`).join('\n');

    const prompt = `
      Generate an image of a professional, official-looking certificate of achievement for GehGeh University.
      
      The design should be elegant and formal, with a border. It should prominently feature the "GehGeh University" name and logo (a stylized 'GU').
      
      The certificate must contain the following text, clearly and legibly:
      
      "Certificate of Achievement"
      "This certificate is proudly presented to:"
      "${input.studentName}"
      "For successfully completing the following courses with a score of ${input.score}%:"
      "${courseList}"
      "Date: ${input.date}"
      
      It should also have a space for a signature under "Professor GehGeh, Chancellor".
      Ensure the layout is balanced and aesthetically pleasing.
    `;
    
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: prompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media?.url) {
        throw new Error('Certificate image generation failed.');
    }

    return {
        certificateDataUri: media.url,
    };
  }
);
