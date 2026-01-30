import { Watch, Instagram, Mail } from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex items-center space-x-2">
            <Watch className="w-6 h-6 text-amber-500" strokeWidth={1.5} />
            <span className="text-xl font-light tracking-widest text-white">
              ESQ<span className="text-amber-500">MODS</span>
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <a href="mailto:contact@esqmods.com" className="text-gray-400 hover:text-amber-500 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://instagram.com/esqmods" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://tiktok.com/@esqmods" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition-colors">
              <TikTokIcon className="w-5 h-5" />
            </a>
          </div>

          <p className="text-gray-600 text-sm text-center">
            Handcrafted with precision and passion
          </p>

          <p className="text-gray-700 text-xs">
            © 2026 ESQMODS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}