import React from 'react';
import { MapPin, Users, Star, Award } from 'lucide-react';

const Cooperatives = () => {
  const cooperatives = [
    {
      id: 1,
      name: 'Cooperativa São Paulo Sustentável',
      location: 'Recife, PE',
      members: 15,
      specialty: 'Móveis em carvalho e teca',
      rating: 4.9,
      established: 2018,
      totalProducts: 127,
      image: '/mesa.jpg', // imagem que você colocou no public
      highlight: 'Especialistas em mesas de jantar sustentáveis'
    },
    {
      id: 2,
      name: 'Artesãos Mineiros Unidos',
      location: 'Belo Horizonte, MG',
      members: 12,
      specialty: 'Bambu e fibras naturais',
      rating: 4.8,
      established: 2016,
      totalProducts: 89,
      image: '/fabricabambu.png',
      highlight: 'Pioneiros no uso sustentável de bambu'
    },
    {
      id: 3,
      name: 'Cooperativa  Ecológica',
      location: 'Jaboatão dos Guararapes, PE',
      members: 8,
      specialty: 'Madeira de reflorestamento',
      rating: 4.9,
      established: 2019,
      totalProducts: 64,
      image: '/especialistaestantes.jpg',
      highlight: 'Especialistas em estantes e aparadores'
    },
    {
      id: 4,
      name: 'Nordeste Artesanal',
      location: 'Campina Grande, PB',
      members: 18,
      specialty: 'Palha e fibras regionais',
      rating: 4.7,
      established: 2020,
      totalProducts: 45,
      image: '/palhademilho.jpg',
      highlight: 'Inovadores em móveis com palha de milho'
    }
  ];

  return (
    <section id="cooperados" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
              Nossos Cooperados
            </span>
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto mb-8">
            Conheça as cooperativas de artesãos parceiras que tornam possível nossa missão de criar móveis sustentáveis únicos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <div className="text-3xl font-bold text-emerald-600 mb-2">4</div>
              <div className="text-stone-600 font-medium">Cooperativas Ativas</div>
            </div>
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <div className="text-3xl font-bold text-emerald-600 mb-2">53</div>
              <div className="text-stone-600 font-medium">Artesãos Especializados</div>
            </div>
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <div className="text-3xl font-bold text-emerald-600 mb-2">325</div>
              <div className="text-stone-600 font-medium">Peças Criadas</div>
            </div>
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <div className="text-3xl font-bold text-emerald-600 mb-2">4.8</div>
              <div className="text-stone-600 font-medium">Avaliação Média</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cooperatives.map(coop => (
            <div key={coop.id} className="bg-gradient-to-br from-white to-emerald-50/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-emerald-100 hover:border-emerald-200">
              <div className="relative">
                <img 
                  src={coop.image} 
                  alt={coop.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="text-sm font-medium text-stone-700">{coop.rating}</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Ativa desde {coop.established}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-stone-800 mb-2">{coop.name}</h3>
                <p className="text-emerald-600 font-medium mb-4">{coop.highlight}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-stone-500" />
                    <span className="text-sm text-stone-600">{coop.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-stone-500" />
                    <span className="text-sm text-stone-600">{coop.members} artesãos</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-stone-500" />
                    <span className="text-sm text-stone-600">{coop.specialty}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-stone-500">📦</span>
                    <span className="text-sm text-stone-600">{coop.totalProducts} produtos</span>
                  </div>
                </div>
                
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                  <h4 className="font-semibold text-stone-800 mb-2">Impacto Social</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-emerald-600 font-bold">{coop.members * 4}</span>
                      <span className="text-stone-600 ml-1">pessoas beneficiadas</span>
                    </div>
                    <div>
                      <span className="text-emerald-600 font-bold">R$ {(coop.totalProducts * 150).toLocaleString()}</span>
                      <span className="text-stone-600 ml-1">renda gerada</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Partnership Call-to-Action */}
        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Seja Nosso Parceiro</h3>
          <p className="text-lg mb-6 opacity-90">
            Você é artesão ou representa uma cooperativa? Junte-se à nossa rede de parceiros sustentáveis!
          </p>
          <button className="bg-white text-emerald-600 hover:bg-stone-50 px-8 py-3 rounded-full font-semibold transition-colors">
            Quero ser Parceiro
          </button>
        </div>
      </div>
    </section>
  );
};

export default Cooperatives;