
'use server';
/**
 * @fileOverview An AI flow for generating a student ID card.
 *
 * - generateIdCard - A function that creates a student ID photo and details.
 * - GenerateIdCardInput - The input type for the generateIdCard function.
 * - GenerateIdCardOutput - The return type for the generateIdCard function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateIdCardInputSchema = z.object({
  name: z.string().describe('The full name of the student.'),
  description: z.string().describe('A description for the desired student ID photo. e.g., "A wise man with a graduation cap"'),
});
export type GenerateIdCardInput = z.infer<typeof GenerateIdCardInputSchema>;

const GenerateIdCardOutputSchema = z.object({
  name: z.string().describe('The full name of the student.'),
  studentId: z.string().describe('The generated unique student ID.'),
  imageDataUri: z.string().describe("The AI-generated photo for the ID card, as a data URI."),
});
export type GenerateIdCardOutput = z.infer<typeof GenerateIdCardOutputSchema>;


export async function generateIdCard(input: GenerateIdCardInput): Promise<GenerateIdCardOutput> {
  return generateIdCardFlow(input);
}


const generateIdCardFlow = ai.defineFlow(
  {
    name: 'generateIdCardFlow',
    inputSchema: GenerateIdCardInputSchema,
    outputSchema: GenerateIdCardOutputSchema,
  },
  async (input) => {
    
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `Generate a realistic, high-quality, professional passport-style photo of a person based on this description: ${input.description}. The photo should be clear, well-lit, and suitable for an official student ID card. It should be a close-up shot of the face against a neutral background.`,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media?.url) {
        throw new Error('Image generation failed.');
    }

    // Generate a random student ID
    const studentId = `GU-${Math.floor(100000 + Math.random() * 900000)}`;

    return {
        name: input.name,
        studentId: studentId,
        imageDataUri: media.url,
    };
  }
);
