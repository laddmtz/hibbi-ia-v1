import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Edit, Loader2 } from "lucide-react";

interface PromptInputProps {
  prompt: string;
  negativePrompt: string;
  isGenerating: boolean;
  onPromptChange: (prompt: string) => void;
  onNegativePromptChange: (negativePrompt: string) => void;
  onGenerate: () => void;
}

export function PromptInput({
  prompt,
  negativePrompt,
  isGenerating,
  onPromptChange,
  onNegativePromptChange,
  onGenerate,
}: PromptInputProps) {
  return (
    <Card className="bg-dark-card border-dark-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <Edit className="text-primary-blue mr-2 h-5 w-5" />
          Create Your Image
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Positive Prompt */}
        <div>
          <Label className="text-sm font-medium text-slate-300 mb-3 block">
            Describe what you want to create (Any language supported 🌍)
          </Label>
          <Textarea
            placeholder="A majestic dragon flying over a mystical forest at sunset, highly detailed, fantasy art, 4k...
            
Examples in other languages:
🇪🇸 Un dragón majestuoso volando sobre un bosque místico al atardecer
🇫🇷 Un dragon majestueux volant au-dessus d'une forêt mystique au coucher du soleil
🇯🇵 夕焼けの神秘的な森の上を飛ぶ雄大なドラゴン
🇨🇳 夕阳西下时在神秘森林上空飞翔的雄伟巨龙"
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            className="w-full bg-slate-700 border-slate-600 text-white resize-none h-32"
          />
          <p className="text-xs text-slate-400 mt-1">
            💡 Pro tip: The AI understands prompts in any language - English, Spanish, French, Japanese, Chinese, and more!
          </p>
        </div>

        {/* Negative Prompt */}
        <div>
          <Label className="text-sm font-medium text-slate-300 mb-3 block">
            Negative prompt (what to avoid)
          </Label>
          <Textarea
            placeholder="blurry, low quality, distorted, ugly, bad anatomy..."
            value={negativePrompt}
            onChange={(e) => onNegativePromptChange(e.target.value)}
            className="w-full bg-slate-700 border-slate-600 text-white resize-none h-20"
          />
        </div>

        {/* Generate Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-400">
              Generation time: <span className="text-green-400 font-semibold">10s - 1min</span>
            </span>
            <span className="text-xs text-blue-400 bg-blue-900/30 px-2 py-1 rounded">
              100% Free
            </span>
          </div>
          <Button
            onClick={onGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="bg-gradient-to-r from-primary-blue to-secondary-purple hover:from-blue-600 hover:to-purple-600 text-white font-semibold px-8 py-3 transition-all transform hover:scale-105 focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 focus:ring-offset-dark-bg flex items-center space-x-2"
          >
            {isGenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <span>⚡</span>
            )}
            <span>{isGenerating ? "Generating... (up to 1 min)" : "Generate Image"}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
