"use client";

import { useState } from "react";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { handleMemeGeneration } from "./actions";

export default function MemeGeneratorClient() {
  const [query, setQuery] = useState("");
  const [memeSnippet, setMemeSnippet] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) {
        toast({
            title: "Error",
            description: "Please enter a topic to generate a meme snippet.",
            variant: "destructive",
        });
        return;
    }
    setIsLoading(true);
    setMemeSnippet("");
    try {
      const result = await handleMemeGeneration(query);
      if (result?.memeSnippet) {
        setMemeSnippet(result.memeSnippet);
      } else {
        throw new Error("Failed to generate meme snippet.");
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation Failed",
        description: "Could not generate a meme snippet. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto bg-muted/50">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-full text-primary">
            <Wand2 className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="font-headline">AI Meme Snippet Generator</CardTitle>
            <CardDescription>Need a witty reply? Let GehGeh's AI find the perfect meme phrase.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., 'feeling motivated'"
            className="flex-grow"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Generating..." : "Generate Snippet"}
          </Button>
        </form>
        {(isLoading || memeSnippet) && (
          <div className="mt-6 p-4 border-l-4 border-primary bg-background rounded-r-lg">
            {isLoading && <p className="text-muted-foreground animate-pulse">Finding the perfect words...</p>}
            {memeSnippet && (
              <blockquote className="text-lg font-semibold text-primary">
                "{memeSnippet}"
              </blockquote>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
