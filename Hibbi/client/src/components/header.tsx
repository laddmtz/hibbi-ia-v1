import { History, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="border-b border-dark-border bg-dark-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-blue to-secondary-purple rounded-xl flex items-center justify-center">
              <span className="text-white text-lg">✨</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary-blue to-secondary-purple bg-clip-text text-transparent">
                HIBBI AI V1
              </h1>
              <p className="text-sm text-slate-400">Free AI Image Generator</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="p-2 rounded-lg bg-dark-card hover:bg-slate-700 transition-colors"
            >
              <History className="h-4 w-4 text-slate-400" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="p-2 rounded-lg bg-dark-card hover:bg-slate-700 transition-colors"
            >
              <Settings className="h-4 w-4 text-slate-400" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
