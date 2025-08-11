import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Zap, Palette, Image as ImageIcon } from "lucide-react";

interface GenerationAnimationProps {
  isGenerating: boolean;
  prompt?: string;
  timeElapsed: number;
}

export function GenerationAnimation({ isGenerating, prompt, timeElapsed }: GenerationAnimationProps) {
  const [animationStep, setAnimationStep] = useState(0);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    if (!isGenerating) {
      setAnimationStep(0);
      setParticles([]);
      return;
    }

    // Create floating particles
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);

    // Animation sequence
    const interval = setInterval(() => {
      setAnimationStep(prev => (prev + 1) % 4);
    }, 1500);

    return () => clearInterval(interval);
  }, [isGenerating]);

  if (!isGenerating) return null;

  const getAnimationText = () => {
    const steps = [
      "Analyzing prompt...",
      "Generating pixels...",
      "Adding details...",
      "Finalizing image..."
    ];
    return steps[animationStep] || steps[0];
  };

  const getAnimationIcon = () => {
    const icons = [Sparkles, Zap, Palette, ImageIcon];
    const Icon = icons[animationStep] || icons[0];
    return <Icon className="h-8 w-8" />;
  };

  return (
    <Card className="bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 border-slate-600 overflow-hidden relative">
      <CardContent className="p-8">
        {/* Background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-2 h-2 bg-gradient-to-r from-primary-blue to-secondary-purple rounded-full opacity-30"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                animation: `float 4s ease-in-out infinite ${particle.delay}s`,
              }}
            />
          ))}
        </div>

        {/* Main animation area */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[300px] space-y-6">
          {/* Animated icon */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-blue to-secondary-purple rounded-full blur-xl opacity-50 animate-pulse" />
            <div className="relative bg-gradient-to-r from-primary-blue to-secondary-purple p-6 rounded-full text-white animate-bounce">
              {getAnimationIcon()}
            </div>
          </div>

          {/* Progress rings */}
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background ring */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(148, 163, 184, 0.2)"
                strokeWidth="4"
              />
              {/* Animated progress ring */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (timeElapsed / 60) * 251.2}
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Time display in center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Animation text */}
          <div className="text-center space-y-2">
            <h3 className="text-xl font-semibold text-white animate-pulse">
              {getAnimationText()}
            </h3>
            {prompt && (
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                "{prompt.slice(0, 100)}{prompt.length > 100 ? "..." : ""}"
              </p>
            )}
          </div>

          {/* Animated wave bars */}
          <div className="flex items-center space-x-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-1 bg-gradient-to-t from-primary-blue to-secondary-purple rounded-full animate-pulse"
                style={{
                  height: `${20 + Math.sin((Date.now() / 200) + (i * 0.5)) * 10}px`,
                  transition: "height 0.3s ease-in-out",
                }}
              />
            ))}
          </div>

          {/* Quality indicator */}
          <div className="flex items-center space-x-2 px-4 py-2 bg-black/20 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-slate-300">
              {timeElapsed < 20 ? "Fast Mode" : "High Quality Mode"}
            </span>
          </div>
        </div>
      </CardContent>


    </Card>
  );
}