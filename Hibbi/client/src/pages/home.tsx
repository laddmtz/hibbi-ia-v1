import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { GenerationSettings } from "@/components/generation-settings";
import { PromptInput } from "@/components/prompt-input";
import { ImageGallery } from "@/components/image-gallery";
import { LanguageExamples } from "@/components/language-examples";
import { GenerationProgress } from "@/components/generation-progress";
import { GenerationAnimation } from "@/components/generation-animation";
import { WelcomeBanner } from "@/components/welcome-banner";
import { Footer } from "@/components/footer";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { type GeneratedImage, type InsertGenerationRequest } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Form state
  const [prompt, setPrompt] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [generationStartTime, setGenerationStartTime] = useState<number | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [settings, setSettings] = useState({
    imageSize: "512x512",
    steps: 6, // Optimized for speed
    cfgScale: 8, // Integer for validation
    seed: undefined as number | undefined,
    model: "stable-diffusion-v1-5",
  });

  // Fetch generated images
  const {
    data: images = [],
    isLoading: imagesLoading,
  } = useQuery<GeneratedImage[]>({
    queryKey: ["/api/images"],
  });

  // Generate image mutation
  const generateMutation = useMutation({
    mutationFn: async (data: InsertGenerationRequest) => {
      const response = await apiRequest("POST", "/api/generate", data);
      return response.json();
    },
    onMutate: () => {
      setGenerationStartTime(Date.now());
      setTimeElapsed(0);
    },
    onSuccess: (data) => {
      setGenerationStartTime(null);
      setTimeElapsed(0);
      toast({
        title: "Image Generated!",
        description: "Your image has been successfully generated.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/images"] });
    },
    onError: (error: any) => {
      setGenerationStartTime(null);
      setTimeElapsed(0);
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate image. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Timer for animation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (generateMutation.isPending && generationStartTime) {
      interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - generationStartTime) / 1000);
        setTimeElapsed(elapsed);
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [generateMutation.isPending, generationStartTime]);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast({
        title: "Missing Prompt",
        description: "Please enter a description for your image.",
        variant: "destructive",
      });
      return;
    }

    const [width, height] = settings.imageSize.split("x").map(Number);

    const generationData: InsertGenerationRequest = {
      prompt: prompt.trim(),
      negativePrompt: negativePrompt.trim() || undefined,
      width,
      height,
      steps: settings.steps,
      cfgScale: Math.round(settings.cfgScale), // Convert to integer for validation
      seed: settings.seed,
      model: settings.model,
    };

    generateMutation.mutate(generationData);
  };

  const handleStyleSelect = (style: string) => {
    const stylePrompts = {
      Photorealistic: "photorealistic, high quality, detailed",
      Artistic: "artistic, painterly, expressive",
      Anime: "anime style, manga, cel shaded",
      Vintage: "vintage, retro, film grain, sepia",
    };

    const stylePrompt = stylePrompts[style as keyof typeof stylePrompts];
    if (stylePrompt) {
      const currentPrompt = prompt.trim();
      if (!currentPrompt.toLowerCase().includes(style.toLowerCase())) {
        setPrompt(currentPrompt + (currentPrompt ? ", " : "") + stylePrompt);
      }
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <WelcomeBanner />
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Settings */}
          <div className="lg:col-span-1 space-y-6">
            <GenerationSettings
              settings={settings}
              onSettingsChange={setSettings}
              onStyleSelect={handleStyleSelect}
            />
            
            <LanguageExamples
              onPromptSelect={setPrompt}
            />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* Prompt Input Section */}
            <PromptInput
              prompt={prompt}
              negativePrompt={negativePrompt}
              isGenerating={generateMutation.isPending}
              onPromptChange={setPrompt}
              onNegativePromptChange={setNegativePrompt}
              onGenerate={handleGenerate}
            />

            {/* Generation Animation & Progress */}
            {generateMutation.isPending && (
              <div className="space-y-6">
                <GenerationAnimation 
                  isGenerating={generateMutation.isPending}
                  prompt={prompt}
                  timeElapsed={timeElapsed}
                />
              </div>
            )}
            
            <GenerationProgress isGenerating={generateMutation.isPending} />

            {/* Generated Images Gallery */}
            <ImageGallery
              images={images}
              isLoading={imagesLoading}
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
