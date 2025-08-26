import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-6 h-6 text-amber-500 mr-2 animate-spin-slow" />
            <span className="text-emerald-700 font-medium uppercase tracking-wide">Móveis Únicos & Sustentáveis</span>
            <Sparkles className="w-6 h-6 text-amber-500 ml-2 animate-spin-slow" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-amber-600 bg-clip-text text-transparent">
              Design Artesanal
            </span>
            <br />
            <span className="text-stone-800">Para Sua Casa</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-stone-600 mb-12 leading-relaxed">
            Deixa a sua casa mais bonita e consciente com a Althar. Nosso aplicativo oferece objetos de decoração feitos com materiais naturais e renováveis.
            <br className="hidden md:block" />
            Combinando design, aconchego e respeito ao meio ambiente. Cada peça é única, artesanal e pensada para transformar seu lar de forma criativa e sustentável.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              Explorar Catálogo
            </button>
            <button className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
              Conheça Nossa História
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-3xl font-bold text-emerald-600 mb-2">100%</h3>
              <p className="text-stone-600 font-medium">Materiais Sustentáveis</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-3xl font-bold text-emerald-600 mb-2">50+</h3>
              <p className="text-stone-600 font-medium">Cooperados Artesãos</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-3xl font-bold text-emerald-600 mb-2">1000+</h3>
              <p className="text-stone-600 font-medium">Peças Únicas Criadas</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-emerald-600" />
      </div>
    </section>
  );
};

export default Hero;