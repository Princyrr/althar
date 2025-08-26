import React, { useState } from 'react';
import { Heart, ShoppingBag, Menu, X, Leaf } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-emerald-100 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Leaf className="w-8 h-8 text-emerald-600" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse"></div>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
              Althar
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#produtos" className="text-emerald-800 hover:text-emerald-600 font-medium transition-colors">
              Produtos
            </a>
            <a href="#sobre" className="text-emerald-800 hover:text-emerald-600 font-medium transition-colors">
              Sobre
            </a>
            <a href="#cooperados" className="text-emerald-800 hover:text-emerald-600 font-medium transition-colors">
              Cooperados
            </a>
            <a href="#localizacao" className="text-emerald-800 hover:text-emerald-600 font-medium transition-colors">
              Localização
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-emerald-50 rounded-full transition-colors relative">
              <Heart className="w-6 h-6 text-emerald-700" />
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
            </button>
            <button className="p-2 hover:bg-emerald-50 rounded-full transition-colors relative">
              <ShoppingBag className="w-6 h-6 text-emerald-700" />
              <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-emerald-50 rounded-full transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-emerald-100">
            <div className="flex flex-col space-y-4">
              <a href="#produtos" className="text-emerald-800 hover:text-emerald-600 font-medium">Produtos</a>
              <a href="#sobre" className="text-emerald-800 hover:text-emerald-600 font-medium">Sobre</a>
              <a href="#cooperados" className="text-emerald-800 hover:text-emerald-600 font-medium">Cooperados</a>
              <a href="#localizacao" className="text-emerald-800 hover:text-emerald-600 font-medium">Localização</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;