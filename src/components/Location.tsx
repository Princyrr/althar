import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

const Location = () => {
  return (
    <section id="localizacao" className="py-20 bg-gradient-to-br from-stone-50 to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
              Nossa Localização
            </span>
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Visite nosso showroom sustentável e conheça pessoalmente as peças artesanais. Estamos estrategicamente localizados para melhor atendê-lo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-2xl font-bold text-stone-800 mb-6">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-800">Endereço Principal</h4>
                    <p className="text-stone-600">Avenida conselheiro rosa e silva, 1247</p>
                    <p className="text-stone-600">Graças - Recife, PE</p>
                    <p className="text-stone-600">CEP: 52020-220</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-800">Telefones</h4>
                    <p className="text-stone-600">(81) 98811-5840</p>
                    <p className="text-stone-600">(81) 98111-5840 (WhatsApp)</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-800">E-mail</h4>
                    <p className="text-stone-600">contato@althar.com.br</p>
                    <p className="text-stone-600">vendas@althar.com.br</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-800">Horário de Funcionamento</h4>
                    <p className="text-stone-600">Segunda a Sexta: 9h às 18h</p>
                    <p className="text-stone-600">Sábado: 9h às 16h</p>
                    <p className="text-stone-600">Domingo: Fechado</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Locations */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-2xl font-bold text-stone-800 mb-6">Outras Localizações</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                  <div>
                    <h4 className="font-semibold text-stone-800">Paraíba</h4>
                    <p className="text-stone-600">Campina Grande - PB</p>
                  </div>
                  <Navigation className="w-5 h-5 text-emerald-600" />
                </div>
                
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                  <div>
                    <h4 className="font-semibold text-stone-800">Belo Horizonte</h4>
                    <p className="text-stone-600">Centro - MG</p>
                  </div>
                  <Navigation className="w-5 h-5 text-emerald-600" />
                </div>
                
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                  <div>
                    <h4 className="font-semibold text-stone-800">Porto Alegre</h4>
                    <p className="text-stone-600">Moinhos de Vento - RS</p>
                  </div>
                  <Navigation className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder and Services */}
          <div className="space-y-8">
            {/* Map */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
              <div className="bg-gradient-to-br from-emerald-100 to-amber-100 rounded-xl h-64 flex items-center justify-center mb-6">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                  <p className="text-emerald-700 font-semibold">Mapa Interativo</p>
                  <p className="text-stone-600 text-sm">Clique para ver no Google Maps</p>
                </div>
              </div>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold transition-colors">
                Abrir no Google Maps
              </button>
            </div>

            {/* Services */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-2xl font-bold text-stone-800 mb-6">Nossos Serviços</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-stone-700">Showroom com peças exclusivas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-stone-700">Consultoria em design sustentável</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-stone-700">Customização de móveis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-stone-700">Entrega e montagem especializada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-stone-700">Certificação de sustentabilidade</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  <span className="text-stone-700">Programa de fidelidade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-amber-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Agende Sua Visita</h3>
            <p className="text-lg mb-6 opacity-90">
              Conheça nosso showroom e veja de perto a qualidade artesanal de nossos móveis sustentáveis.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-white text-emerald-600 hover:bg-stone-50 px-8 py-3 rounded-full font-semibold transition-colors">
                Agendar Visita
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-3 rounded-full font-semibold transition-all">
                Fale Conosco
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;