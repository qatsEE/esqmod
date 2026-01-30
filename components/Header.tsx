import { Watch, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Watch className="w-7 h-7 text-amber-500" strokeWidth={1.5} />
            <span className="text-2xl font-light tracking-widest text-white">
              ESQ<span className="text-amber-500">MODS</span>
            </span>
          </div>

          <div className="flex items-center space-x-8">
            <div className="hidden md:flex items-center space-x-8 text-sm tracking-wide">
              <a href="#collection" className="text-gray-300 hover:text-amber-500 transition-colors">
                COLLECTION
              </a>
            </div>
            
            <button 
              onClick={onCartClick}
              className="relative text-gray-300 hover:text-amber-500 transition-colors"
            >
              <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}