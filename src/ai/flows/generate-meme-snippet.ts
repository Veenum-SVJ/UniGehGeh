'use server';

/**
 * @fileOverview Generates a relevant meme snippet or catchphrase based on user queries.
 *
 * - generateMemeSnippet - A function that generates meme snippets.
 * - GenerateMemeSnippetInput - The input type for the generateMemeSnippet function.
 * - GenerateMemeSnippetOutput - The return type for the generateMemeSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMemeSnippetInputSchema = z.object({
  query: z.string().describe('The user query or question.'),
});
export type GenerateMemeSnippetInput = z.infer<typeof GenerateMemeSnippetInputSchema>;

const GenerateMemeSnippetOutputSchema = z.object({
  memeSnippet: z.string().describe('A relevant meme snippet or catchphrase.'),
});
export type GenerateMemeSnippetOutput = z.infer<typeof GenerateMemeSnippetOutputSchema>;

export async function generateMemeSnippet(input: GenerateMemeSnippetInput): Promise<GenerateMemeSnippetOutput> {
  return generateMemeSnippetFlow(input);
}

const getMemeSnippet = ai.defineTool(
  {
    name: 'getMemeSnippet',
    description: 'Returns a relevant meme snippet or catchphrase based on the user query.',
    inputSchema: z.object({
      query: z.string().describe('The user query or question.'),
    }),
    outputSchema: z.string().describe('A relevant meme snippet or catchphrase.'),
  },
  async (input) => {
    // Dummy implementation - replace with actual meme retrieval logic
    const memes = [
      'That’s what she said!',
      'One does not simply walk into Mordor.',
      'Winter is coming.',
      'Y U NO ...?',
      'All your base are belong to us.',
    ];
    // Return a meme based on the query, or a random one if no match
    const meme = memes.find(meme => meme.toLowerCase().includes(input.query.toLowerCase())) || memes[Math.floor(Math.random() * memes.length)];
    return meme;
  }
);

const prompt = ai.definePrompt({
  name: 'generateMemeSnippetPrompt',
  tools: [getMemeSnippet],
  input: {schema: GenerateMemeSnippetInputSchema},
  output: {schema: GenerateMemeSnippetOutputSchema},
  system: `You are a meme generator.  Use the getMemeSnippet tool to find a meme that matches the user's query.`,
  prompt: `Here's the query: {{{query}}}. What meme snippet or catchphrase is most relevant?`,  
});

const generateMemeSnippetFlow = ai.defineFlow(
  {
    name: 'generateMemeSnippetFlow',
    inputSchema: GenerateMemeSnippetInputSchema,
    outputSchema: GenerateMemeSnippetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {memeSnippet: output!};
  }
);
