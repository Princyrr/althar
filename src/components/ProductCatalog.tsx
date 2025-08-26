import React, { useState } from 'react';
import { Heart, ShoppingBag, Filter, Search } from 'lucide-react';

const ProductCatalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');

   const products = [
    {
      id: 1,
      name: 'Mesa de Jantar Carvalho',
      category: 'mesa',
      price: 1550,
      originalPrice: 2200,
      profit: 25,
      dimensions: '180 x 90 x 75 cm',
      material: 'Carvalho maciço certificado',
      craftsman: 'João Silva',
      location: 'Recife, PE',
      image: '/carvalhomacico.jpg', // imagem no public
      sustainable: true,
      inStock: 3
    },
    {
      id: 2,
      name: 'Cadeira Bambu Elegante',
      category: 'cadeira',
      price: 120,
      originalPrice: 320,
      profit: 35,
      dimensions: '45 x 45 x 82 cm',
      material: 'Bambu tratado naturalmente',
      craftsman: 'Maria Santos',
      location: 'Jaboatão dos Guararapes, PE',
      image: '/cadeirabambu.jpg',
      sustainable: true,
      inStock: 8
    },
    {
      id: 3,
      name: 'Estante Eucalipto',
      category: 'estante',
      price: 580,
      originalPrice: 950,
      profit: 28,
      dimensions: '120 x 30 x 180 cm',
      material: 'Eucalipto reflorestado',
      craftsman: 'Carlos Oliveira',
      location: 'Rio Grande do Sul, RS',
      image: '/estanteeucalipto.jpg',
      sustainable: true,
      inStock: 2
    },
    {
      id: 4,
      name: 'Sofá Palha de Milho',
      category: 'sofa',
      price: 800,
      originalPrice: 1000,
      profit: 30,
      dimensions: '210 x 90 x 80 cm',
      material: 'Estrutura madeira + palha de milho',
      craftsman: 'Ana Costa',
      location: 'Ceará, CE',
      image: '/sofamilho.jpg',
      sustainable: true,
      inStock: 1
    },
    {
      id: 5,
      name: 'Mesa Centro Teca',
      category: 'mesa',
      price: 890,
      originalPrice: 1100,
      profit: 22,
      dimensions: '100 x 60 x 45 cm',
      material: 'Teca certificada FSC',
      craftsman: 'Pedro Ferreira',
      location: 'Recife, PE',
      image: '/centrodemesa.jpg',
      sustainable: true,
      inStock: 5
    },
    {
      id: 6,
      name: 'Aparador Pinus Reciclado',
      category: 'aparador',
      price: 650,
      originalPrice: 1050,
      profit: 18,
      dimensions: '150 x 45 x 85 cm',
      material: 'Pinus de demolição',
      craftsman: 'Lucia Mendes',
      location: 'Santa Catarina, SC',
      image: '/aparadorpinus.jpg',
      sustainable: true,
      inStock: 4
    }
  ];

  const categories = [
    { value: 'todos', label: 'Todos os Produtos' },
    { value: 'mesa', label: 'Mesas' },
    { value: 'cadeira', label: 'Cadeiras' },
    { value: 'sofa', label: 'Sofás' },
    { value: 'estante', label: 'Estantes' },
    { value: 'aparador', label: 'Aparadores' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.material.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="produtos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
              Nosso Catálogo
            </span>
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Descubra móveis únicos criados por artesãos talentosos, com transparência total sobre preços, lucros e impacto social.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-12 space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-emerald-600" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-emerald-50 hover:border-emerald-200 hover:-translate-y-2">
              <div className="relative group">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                    Sustentável
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors">
                    <Heart className="w-5 h-5 text-stone-600 hover:text-red-500" />
                  </button>
                  <button className="bg-emerald-600 hover:bg-emerald-700 p-2 rounded-full transition-colors">
                    <ShoppingBag className="w-5 h-5 text-white" />
                  </button>
                </div>
                {product.inStock <= 3 && (
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                      {product.inStock} restantes
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-stone-800 mb-2">{product.name}</h3>
                <p className="text-stone-600 mb-3">{product.material}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="font-medium text-stone-500">Dimensões:</span>
                    <p className="text-stone-700">{product.dimensions}</p>
                  </div>
                  <div>
                    <span className="font-medium text-stone-500">Artesão:</span>
                    <p className="text-stone-700">{product.craftsman}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-emerald-600">
                        R$ {product.price.toLocaleString()}
                      </span>
                      <span className="text-stone-400 line-through">
                        R$ {product.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-amber-600 font-medium">
                      {product.profit}% de lucro justo
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-stone-500">
                  <span>📍 {product.location}</span>
                  <span>✓ Em estoque</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;