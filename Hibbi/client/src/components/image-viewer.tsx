import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Copy, Maximize2, X, Info } from "lucide-react";
import { type GeneratedImage } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface ImageViewerProps {
  image: GeneratedImage | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageViewer({ image, isOpen, onClose }: ImageViewerProps) {
  const { toast } = useToast();
  const [isImageLoading, setIsImageLoading] = useState(true);

  if (!image) return null;

  const downloadImage = async () => {
    try {
      const response = await fetch(image.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `hibbi-ai-${image.prompt.slice(0, 30).replace(/[^a-zA-Z0-9]/g, "-")}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast({
        title: "Image Downloaded",
        description: "Image saved to your downloads folder",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to download image. Please try again.",
        variant: "destructive",
      });
    }
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(image.prompt);
    toast({
      title: "Prompt Copied",
      description: "Prompt copied to clipboard",
    });
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full bg-dark-bg border-dark-border">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-white">
              Generated Image
            </DialogTitle>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Image Display */}
          <div className="lg:col-span-2">
            <div className="relative bg-slate-800 rounded-lg overflow-hidden">
              {isImageLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
                </div>
              )}
              <img
                src={image.imageUrl}
                alt={image.prompt}
                className="w-full h-auto max-h-[600px] object-contain"
                onLoad={() => setIsImageLoading(false)}
                onError={() => setIsImageLoading(false)}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4 mt-4">
              <Button
                onClick={downloadImage}
                className="bg-primary-blue hover:bg-blue-600 text-white flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </Button>
              <Button
                onClick={() => window.open(image.imageUrl, "_blank")}
                className="bg-secondary-purple hover:bg-purple-600 text-white flex items-center space-x-2"
              >
                <Maximize2 className="h-4 w-4" />
                <span>Full Size</span>
              </Button>
              <Button
                onClick={copyPrompt}
                className="bg-green-600 hover:bg-green-700 text-white flex items-center space-x-2"
              >
                <Copy className="h-4 w-4" />
                <span>Copy Prompt</span>
              </Button>
            </div>
          </div>

          {/* Image Details */}
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Info className="h-5 w-5 mr-2 text-primary-blue" />
                Image Details
              </h3>
              
              <div className="space-y-3 text-sm">
                <div>
                  <label className="text-slate-400 block">Prompt:</label>
                  <p className="text-white mt-1 p-2 bg-slate-700 rounded text-sm">
                    {image.prompt}
                  </p>
                </div>

                {image.negativePrompt && (
                  <div>
                    <label className="text-slate-400 block">Negative Prompt:</label>
                    <p className="text-white mt-1 p-2 bg-slate-700 rounded text-sm">
                      {image.negativePrompt}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block">Dimensions:</label>
                    <Badge className="mt-1 bg-blue-600 text-white">
                      {image.width} × {image.height}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-slate-400 block">Steps:</label>
                    <Badge className="mt-1 bg-green-600 text-white">
                      {image.steps}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block">CFG Scale:</label>
                    <Badge className="mt-1 bg-purple-600 text-white">
                      {image.cfgScale}
                    </Badge>
                  </div>
                  {image.seed && (
                    <div>
                      <label className="text-slate-400 block">Seed:</label>
                      <Badge className="mt-1 bg-orange-600 text-white">
                        {image.seed}
                      </Badge>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-slate-400 block">Model:</label>
                  <Badge className="mt-1 bg-indigo-600 text-white">
                    {image.model}
                  </Badge>
                </div>

                <div>
                  <label className="text-slate-400 block">Generated:</label>
                  <p className="text-slate-300 mt-1">
                    {formatDate(new Date(image.createdAt))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}