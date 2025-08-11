import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Clock, Zap } from "lucide-react";

interface GenerationProgressProps {
  isGenerating: boolean;
}

export function GenerationProgress({ isGenerating }: GenerationProgressProps) {
  const [progress, setProgress] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    if (!isGenerating) {
      setProgress(0);
      setTimeElapsed(0);
      return;
    }

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const seconds = Math.floor(elapsed / 1000);
      setTimeElapsed(seconds);

      // Simulate progress based on time (reaches 90% at 60 seconds for quality generation)
      const progressPercent = Math.min((seconds / 60) * 90, 90);
      setProgress(progressPercent);
    }, 1000);

    return () => clearInterval(interval);
  }, [isGenerating]);

  if (!isGenerating) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}:${secs.toString().padStart(2, "0")}` : `${secs}s`;
  };

  return (
    <Card className="bg-dark-card border-dark-border">
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-yellow-400 animate-pulse" />
              <span className="text-sm font-medium text-slate-300">
                Generating your image...
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Clock className="h-4 w-4" />
              <span>{formatTime(timeElapsed)} / 1:00</span>
            </div>
          </div>
          
          <Progress value={progress} className="w-full" />
          
          <div className="flex justify-between text-xs text-slate-500">
            <span>Processing with Pollinations AI</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          
          {timeElapsed > 45 && (
            <div className="text-xs text-yellow-400 flex items-center space-x-1">
              <span>⚠️</span>
              <span>Almost done - generating high quality image!</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}