export function Footer() {
  return (
    <footer className="border-t border-dark-border bg-dark-card/50 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-blue to-secondary-purple rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">✨</span>
            </div>
            <span className="text-slate-400">© 2024 HIBBI AI V1. Powered by Stable Diffusion.</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
