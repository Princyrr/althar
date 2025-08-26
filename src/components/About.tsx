import React from 'react';
import { Leaf, Recycle, Heart, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
      title: 'Materiais Naturais',
      description: 'Usamos apenas materiais certificados e de origem sustentável, priorizando madeiras de reflorestamento e fibras naturais.'
    },
    {
      icon: <Recycle className="w-8 h-8 text-emerald-600" />,
      title: 'Zero Desperdício',
      description: 'Nosso processo produtivo reutiliza 100% dos resíduos, transformando sobras em novas peças ou compostagem natural.'
    },
    {
      icon: <Heart className="w-8 h-8 text-emerald-600" />,
      title: 'Comércio Justo',
      description: 'Garantimos remuneração justa para todos os artesãos cooperados, promovendo o desenvolvimento social sustentável.'
    },
    {
      icon: <Award className="w-8 h-8 text-emerald-600" />,
      title: 'Qualidade Artesanal',
      description: 'Cada peça é única, criada com técnicas tradicionais passadas de geração em geração por mestres artesãos.'
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-emerald-50 to-stone-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                Nossa Missão
              </span>
            </h2>
            <div className="space-y-6 text-lg text-stone-700">
              <p>
                Na <strong>Althar</strong>, acreditamos que móveis não são apenas objetos, mas histórias vivas que conectam pessoas, 
                tradições e a natureza. Cada peça em nosso catálogo é cuidadosamente criada por artesãos especializados 
                que dominam técnicas tradicionais e sustentáveis.
              </p>
              <p>
                Trabalhamos exclusivamente com materiais naturais e renováveis, garantindo que cada móvel não apenas 
                embeleze seu espaço, mas também contribua para um futuro mais sustentável. Nossa transparência total 
                sobre preços e lucros reflete nosso compromisso com práticas éticas.
              </p>
              <p>
                Somos mais que uma empresa - somos uma comunidade que valoriza o trabalho artesanal, promove 
                o desenvolvimento social e preserva tradições centenárias de marcenaria sustentável.
              </p>
            </div>
            
            <div className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">Impacto Social</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-emerald-600">50+</div>
                  <div className="text-sm text-stone-600">Famílias Beneficiadas</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">12</div>
                  <div className="text-sm text-stone-600">Estados Atendidos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">100%</div>
                  <div className="text-sm text-stone-600">Sustentável</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Process Timeline */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-stone-800">
            Nosso Processo Sustentável
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Seleção de Material', desc: 'Escolhemos madeiras certificadas e materiais naturais de origem sustentável.' },
              { step: '02', title: 'Criação Artesanal', desc: 'Nossos artesãos especialistas criam cada peça usando técnicas tradicionais.' },
              { step: '03', title: 'Controle de Qualidade', desc: 'Cada móvel passa por rigorosa inspeção para garantir excelência.' },
              { step: '04', title: 'Entrega Responsável', desc: 'Embalagem ecológica e logística otimizada para menor impacto ambiental.' }
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold text-stone-800 mb-2">{item.title}</h4>
                <p className="text-stone-600">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-emerald-300 to-amber-300 -z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;