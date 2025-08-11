import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LanguageExamplesProps {
  onPromptSelect: (prompt: string) => void;
}

export function LanguageExamples({ onPromptSelect }: LanguageExamplesProps) {
  const { toast } = useToast();

  const examplePrompts = [
    {
      language: "English",
      flag: "🇺🇸",
      prompt: "A futuristic city at sunset with flying cars, cyberpunk style, neon lights, highly detailed"
    },
    {
      language: "Spanish",
      flag: "🇪🇸", 
      prompt: "Un gato mágico con alas de mariposa en un jardín encantado, arte digital, colores vibrantes"
    },
    {
      language: "French",
      flag: "🇫🇷",
      prompt: "Un château médiéval flottant dans les nuages, style fantasy, lumière dorée du matin"
    },
    {
      language: "Japanese",
      flag: "🇯🇵",
      prompt: "桜の花びらが舞う古い日本庭園、水彩画風、柔らかい光"
    },
    {
      language: "Chinese",
      flag: "🇨🇳", 
      prompt: "古代中国山水画风格的龙在云雾中飞翔，水墨画，意境深远"
    },
    {
      language: "German",
      flag: "🇩🇪",
      prompt: "Ein mystischer Wald mit leuchtenden Pilzen bei Mondschein, fantasy art, magische Atmosphäre"
    },
    {
      language: "Italian",
      flag: "🇮🇹",
      prompt: "Una piazza italiana al tramonto con fontana barocca, pittura ad olio, colori caldi"
    },
    {
      language: "Portuguese",
      flag: "🇧🇷",
      prompt: "Uma praia tropical com palmeiras e águas cristalinas, arte digital, cores vibrantes"
    }
  ];

  const handleCopyPrompt = (prompt: string, language: string) => {
    navigator.clipboard.writeText(prompt);
    toast({
      title: "Prompt Copied!",
      description: `${language} prompt copied to clipboard`,
    });
    onPromptSelect(prompt);
  };

  return (
    <Card className="bg-dark-card border-dark-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <Globe className="text-green-400 mr-2 h-5 w-5" />
          Multi-Language Examples 🌍
        </CardTitle>
        <p className="text-sm text-slate-400">
          Try prompts in different languages - HIBBI AI understands them all!
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {examplePrompts.map((example, index) => (
            <div
              key={index}
              className="p-3 bg-slate-800 rounded-lg border border-slate-600 hover:border-primary-blue transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-300 flex items-center">
                  {example.flag} {example.language}
                </span>
                <Button
                  onClick={() => handleCopyPrompt(example.prompt, example.language)}
                  size="sm"
                  className="bg-primary-blue hover:bg-blue-600 text-white p-2 h-8"
                  title="Use this prompt"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">
                {example.prompt}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}