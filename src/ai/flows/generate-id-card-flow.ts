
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
  level: z.string().describe("The student's current university level."),
  photoDataUri: z.string().describe("A photo of the student, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type GenerateIdCardInput = z.infer<typeof GenerateIdCardInputSchema>;

const GenerateIdCardOutputSchema = z.object({
  name: z.string().describe('The full name of the student.'),
  level: z.string().describe("The student's current university level."),
  matricNumber: z.string().describe('The generated unique student matriculation number.'),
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
    
    // In a more advanced flow, we could use AI to validate the photo,
    // crop it to a headshot, or apply a specific style.
    // For now, we'll just use the uploaded photo directly.
    const matricNumber = `GU-${Math.floor(100000 + Math.random() * 900000)}`;

    return {
        name: input.name,
        level: input.level,
        matricNumber: matricNumber,
        imageDataUri: input.photoDataUri,
    };
  }
);
