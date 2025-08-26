import React from 'react';
import { Leaf, Heart, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Leaf className="w-8 h-8 text-emerald-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                Althar
              </h3>
            </div>
            <p className="text-stone-300 leading-relaxed">
              Criamos móveis únicos e sustentáveis, conectando artesãos talentosos com pessoas que valorizam design consciente e qualidade artesanal.
            </p>
            <div className="flex space-x-4">
              <button className="bg-stone-800 hover:bg-emerald-600 p-2 rounded-full transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="bg-stone-800 hover:bg-emerald-600 p-2 rounded-full transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="bg-stone-800 hover:bg-emerald-600 p-2 rounded-full transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="bg-stone-800 hover:bg-emerald-600 p-2 rounded-full transition-colors">
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-400">Navegação</h4>
            <ul className="space-y-3">
              <li><a href="#produtos" className="text-stone-300 hover:text-emerald-400 transition-colors">Produtos</a></li>
              <li><a href="#sobre" className="text-stone-300 hover:text-emerald-400 transition-colors">Sobre Nós</a></li>
              <li><a href="#cooperados" className="text-stone-300 hover:text-emerald-400 transition-colors">Cooperados</a></li>
              <li><a href="#localizacao" className="text-stone-300 hover:text-emerald-400 transition-colors">Localização</a></li>
              <li><a href="#" className="text-stone-300 hover:text-emerald-400 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-400">Categorias</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-stone-300 hover:text-emerald-400 transition-colors">Mesas</a></li>
              <li><a href="#" className="text-stone-300 hover:text-emerald-400 transition-colors">Cadeiras</a></li>
              <li><a href="#" className="text-stone-300 hover:text-emerald-400 transition-colors">Sofás</a></li>
              <li><a href="#" className="text-stone-300 hover:text-emerald-400 transition-colors">Estantes</a></li>
              <li><a href="#" className="text-stone-300 hover:text-emerald-400 transition-colors">Aparadores</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-400">Contato</h4>
            <ul className="space-y-3 text-stone-300">
              <li>
                <span className="block text-sm">📍 Endereço:</span>
                Avenida conselheiro rosa e silva, 1247<br />
                Graças - Recife, PE
              </li>
              <li>
                <span className="block text-sm">📞 Telefone:</span>
                (81) 98811-5840
              </li>
              <li>
                <span className="block text-sm">✉️ E-mail:</span>
                contato@althar.com.br
              </li>
              <li>
                <span className="block text-sm">🕒 Horário:</span>
                Segunda a Sexta: 9h às 18h
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-stone-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-stone-400 text-sm">
              © 2024 Althar. Todos os direitos reservados. 
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-stone-400 hover:text-emerald-400 transition-colors">Política de Privacidade</a>
              <a href="#" className="text-stone-400 hover:text-emerald-400 transition-colors">Termos de Uso</a>
              <a href="#" className="text-stone-400 hover:text-emerald-400 transition-colors">Sustentabilidade</a>
            </div>
            <div className="flex items-center space-x-2 text-sm text-stone-400">
              <span>Feito por</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>Lucas Gabriel, João Marcelo, Gabriel Gueges e Artur Gimenes.</span>
            </div>
          </div>
        </div>

        {/* Sustainability Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-emerald-900/50 px-6 py-3 rounded-full border border-emerald-700">
            <Leaf className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 font-medium">100% Sustentável</span>
            <span className="text-stone-400">•</span>
            <span className="text-stone-400">Certificado FSC</span>
            <span className="text-stone-400">•</span>
            <span className="text-stone-400">Comércio Justo</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;