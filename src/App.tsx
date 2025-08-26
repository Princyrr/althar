import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import About from './components/About';
import Cooperatives from './components/Cooperatives';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50 to-emerald-50">
      <Header />
      <Hero />
      <ProductCatalog />
      <About />
      <Cooperatives />
      <Location />
      <Footer />
    </div>
  );
}

export default App;