import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Watch, Search } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', view: ViewState.HOME },
    { label: 'Shop Collection', view: ViewState.SHOP },
    { label: 'Mod Configurator', view: ViewState.BUILDER },
    { label: 'About Us', view: ViewState.ABOUT },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-luxury-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setView(ViewState.HOME)}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-sm flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-500">
            <span className="text-luxury-900 font-bold text-xl group-hover:-rotate-45 transition-transform duration-500">E</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-serif text-xl tracking-wider font-bold">ESQ<span className="text-gold-500">MODS</span></span>
            <span className="text-xs text-gray-400 tracking-[0.2em] uppercase">Exclusive</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => setView(link.view)}
              className={`text-sm uppercase tracking-widest hover:text-gold-400 transition-colors ${currentView === link.view ? 'text-gold-500 font-semibold' : 'text-gray-300'}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <button className="text-gray-300 hover:text-white transition-colors">
            <Search size={20} />
          </button>
          <button 
            className="text-gray-300 hover:text-gold-400 transition-colors relative"
            onClick={() => setView(ViewState.CART)}
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold-500 text-luxury-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-luxury-900 border-t border-gray-800 animate-fade-in-down">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  setView(link.view);
                  setMobileMenuOpen(false);
                }}
                className={`text-left text-lg uppercase tracking-widest ${currentView === link.view ? 'text-gold-500' : 'text-gray-300'}`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;