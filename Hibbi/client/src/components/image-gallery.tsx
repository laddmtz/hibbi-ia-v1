import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Images, Grid3X3, List, Download, Maximize2, Copy, Plus, Eye } from "lucide-react";
import { type GeneratedImage } from "@shared/schema";
import { ImageViewer } from "./image-viewer";

interface ImageGalleryProps {
  images: GeneratedImage[];
  isLoading: boolean;
  onLoadMore?: () => void;
}

export function ImageGallery({ images, isLoading, onLoadMore }: ImageGalleryProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const downloadImage = async (imageUrl: string, prompt: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `hibbi-ai-${prompt.slice(0, 30).replace(/[^a-zA-Z0-9]/g, "-")}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to download image:", error);
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  const getSizeColor = (width: number, height: number) => {
    if (width === height) return "bg-green-600";
    if (width > height) return "bg-blue-600";
    return "bg-purple-600";
  };

  const openImageViewer = (image: GeneratedImage) => {
    setSelectedImage(image);
    setIsViewerOpen(true);
  };

  return (
    <Card className="bg-dark-card border-dark-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center">
            <Images className="text-secondary-purple mr-2 h-5 w-5" />
            Generated Images
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === "grid" ? "bg-slate-600" : "bg-slate-700 hover:bg-slate-600"
              }`}
            >
              <Grid3X3 className="h-4 w-4 text-slate-400" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === "list" ? "bg-slate-600" : "bg-slate-700 hover:bg-slate-600"
              }`}
            >
              <List className="h-4 w-4 text-slate-400" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && images.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
          </div>
        ) : images.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-600 rounded-xl">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-blue to-secondary-purple rounded-full flex items-center justify-center mb-4 animate-float">
              <span className="text-white text-2xl">✨</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-300 mb-2">Create Your First Image</h3>
            <p className="text-slate-500 max-w-md">
              Enter a description above and click generate to create stunning AI-generated images with Stable Diffusion.
            </p>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
            {images.map((image) => (
              <div
                key={image.id}
                className="group relative bg-slate-800 rounded-xl overflow-hidden border border-slate-600 hover:border-primary-blue transition-all transform hover:scale-105"
              >
                <img
                  src={image.imageUrl}
                  alt={image.prompt}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => openImageViewer(image)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => downloadImage(image.imageUrl, image.prompt)}
                      className="bg-primary-blue hover:bg-blue-600 text-white p-3 rounded-lg transition-colors"
                      title="Download"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => window.open(image.imageUrl, "_blank")}
                      className="bg-secondary-purple hover:bg-purple-600 text-white p-3 rounded-lg transition-colors"
                      title="Full Size"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-slate-400 line-clamp-2 mb-2">{image.prompt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {formatTimeAgo(new Date(image.createdAt))}
                    </span>
                    <Badge
                      className={`text-xs text-white px-2 py-1 rounded-full ${getSizeColor(
                        image.width,
                        image.height
                      )}`}
                    >
                      {image.width}x{image.height}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {images.length > 0 && onLoadMore && (
          <div className="flex justify-center mt-8">
            <Button
              onClick={onLoadMore}
              className="bg-slate-700 hover:bg-slate-600 text-white font-medium px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Load More Images</span>
            </Button>
          </div>
        )}
      </CardContent>
      
      <ImageViewer
        image={selectedImage}
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
      />
    </Card>
  );
}
