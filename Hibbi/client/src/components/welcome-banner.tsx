import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Globe, Zap, Gift } from "lucide-react";

export function WelcomeBanner() {
  return (
    <Card className="bg-gradient-to-r from-primary-blue/20 to-secondary-purple/20 border-primary-blue/30 mb-8">
      <CardContent className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-blue to-secondary-purple rounded-xl flex items-center justify-center">
            <Sparkles className="text-white h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Welcome to HIBBI AI V1</h2>
            <p className="text-slate-300">Free AI image generation powered by advanced models</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3 p-3 bg-black/20 rounded-lg">
            <Gift className="h-5 w-5 text-green-400" />
            <div>
              <p className="text-sm font-medium text-white">100% Free</p>
              <p className="text-xs text-slate-400">No API keys required</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-black/20 rounded-lg">
            <Zap className="h-5 w-5 text-yellow-400" />
            <div>
              <p className="text-sm font-medium text-white">Lightning Fast</p>
              <p className="text-xs text-slate-400">10s - 1min generation</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-black/20 rounded-lg">
            <Globe className="h-5 w-5 text-blue-400" />
            <div>
              <p className="text-sm font-medium text-white">Multi-Language</p>
              <p className="text-xs text-slate-400">Prompts in any language</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}