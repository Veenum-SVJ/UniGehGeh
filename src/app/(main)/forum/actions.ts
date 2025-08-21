"use server";

import { generateMemeSnippet, GenerateMemeSnippetOutput } from "@/ai/flows/generate-meme-snippet";

export async function handleMemeGeneration(query: string): Promise<GenerateMemeSnippetOutput | null> {
  try {
    const result = await generateMemeSnippet({ query });
    return result;
  } catch (error) {
    console.error("Error generating meme snippet:", error);
    return null;
  }
}
