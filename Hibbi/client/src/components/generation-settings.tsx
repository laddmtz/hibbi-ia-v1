import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sliders, Palette } from "lucide-react";

interface GenerationSettingsProps {
  settings: {
    imageSize: string;
    steps: number;
    cfgScale: number;
    seed?: number;
    model: string;
  };
  onSettingsChange: (settings: any) => void;
  onStyleSelect: (style: string) => void;
}

export function GenerationSettings({ settings, onSettingsChange, onStyleSelect }: GenerationSettingsProps) {
  const handleImageSizeChange = (value: string) => {
    onSettingsChange({ ...settings, imageSize: value });
  };

  const handleStepsChange = (value: number[]) => {
    onSettingsChange({ ...settings, steps: value[0] });
  };

  const handleCfgScaleChange = (value: number[]) => {
    onSettingsChange({ ...settings, cfgScale: value[0] });
  };

  const handleSeedChange = (value: string) => {
    const seed = value ? parseInt(value) : undefined;
    onSettingsChange({ ...settings, seed });
  };

  const handleModelChange = (value: string) => {
    onSettingsChange({ ...settings, model: value });
  };

  const quickStyles = [
    { name: "Photorealistic", color: "from-blue-600 to-blue-700" },
    { name: "Artistic", color: "from-purple-600 to-purple-700" },
    { name: "Anime", color: "from-green-600 to-green-700" },
    { name: "Vintage", color: "from-orange-600 to-orange-700" },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-dark-card border-dark-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center">
            <Sliders className="text-primary-blue mr-2 h-5 w-5" />
            Generation Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Image Size */}
          <div>
            <Label className="text-sm font-medium text-slate-300 mb-3 block">Image Size</Label>
            <Select value={settings.imageSize} onValueChange={handleImageSizeChange}>
              <SelectTrigger className="w-full bg-slate-700 border-slate-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="512x512">512 x 512 (Square)</SelectItem>
                <SelectItem value="768x512">768 x 512 (Landscape)</SelectItem>
                <SelectItem value="512x768">512 x 768 (Portrait)</SelectItem>
                <SelectItem value="1024x1024">1024 x 1024 (Large Square)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Steps - Quality vs Speed */}
          <div>
            <Label className="text-sm font-medium text-slate-300 mb-3 block">
              Generation Steps: <span className="text-primary-blue font-semibold">{settings.steps}</span>
              <span className="text-green-400 text-xs ml-2">
                {settings.steps >= 6 ? "🎯 High Quality (1 min)" : "⚡ Fast (10-20s)"}
              </span>
            </Label>
            <Slider
              value={[settings.steps]}
              onValueChange={handleStepsChange}
              min={4}
              max={8}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>4</span>
              <span>⚡ Fast</span>
              <span>🎯 Quality</span>
              <span>8</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {settings.steps >= 6 
                ? "High quality generation (30-60 seconds)" 
                : "Fast generation (10-20 seconds)"}
            </p>
          </div>

          {/* CFG Scale */}
          <div>
            <Label className="text-sm font-medium text-slate-300 mb-3 block">
              CFG Scale: <span className="text-primary-blue font-semibold">{settings.cfgScale}</span>
            </Label>
            <Slider
              value={[settings.cfgScale]}
              onValueChange={handleCfgScaleChange}
              min={1}
              max={20}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1</span>
              <span>Creative</span>
              <span>Precise</span>
              <span>20</span>
            </div>
          </div>

          {/* Seed */}
          <div>
            <Label className="text-sm font-medium text-slate-300 mb-3 block">Seed (Optional)</Label>
            <Input
              type="number"
              placeholder="Random"
              value={settings.seed || ""}
              onChange={(e) => handleSeedChange(e.target.value)}
              className="w-full bg-slate-700 border-slate-600 text-white"
            />
          </div>

          {/* Model Selection */}
          <div>
            <Label className="text-sm font-medium text-slate-300 mb-3 block">Model</Label>
            <Select value={settings.model} onValueChange={handleModelChange}>
              <SelectTrigger className="w-full bg-slate-700 border-slate-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="stable-diffusion-v1-5">Stable Diffusion v1.5</SelectItem>
                <SelectItem value="stable-diffusion-v2-1">Stable Diffusion v2.1</SelectItem>
                <SelectItem value="dreamshaper">DreamShaper</SelectItem>
                <SelectItem value="realistic-vision">Realistic Vision</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Quick Styles */}
      <Card className="bg-dark-card border-dark-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center">
            <Palette className="text-secondary-purple mr-2 h-5 w-5" />
            Quick Styles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {quickStyles.map((style) => (
              <Button
                key={style.name}
                onClick={() => onStyleSelect(style.name)}
                className={`p-3 bg-gradient-to-br ${style.color} hover:scale-105 transition-all transform text-sm font-medium`}
              >
                {style.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
