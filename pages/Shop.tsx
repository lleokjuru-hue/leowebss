
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { PRODUCTS } from '../constants';

interface ShopProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  hiddenProducts: string[];
  onToggleHide: (id: string) => void;
}

const Shop: React.FC<ShopProps> = ({ products, wishlist, onToggleWishlist, hiddenProducts, onToggleHide }) => {
  const [categoryFilter, setCategoryFilter] = useState('Todos');
  const [priceFilter, setPriceFilter] = useState<number | null>(null);
  
  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.categoria)))];

  const filteredProducts = useMemo(() => {
    let base = categoryFilter === 'Todos' ? products : products.filter(p => p.categoria === categoryFilter);
    if (priceFilter) {
      base = base.filter(p => p.preco <= priceFilter);
    }
    return base.filter(p => !hiddenProducts.includes(p.id));
  }, [categoryFilter, priceFilter, hiddenProducts, products]);

  return (
    <div className="pt-32 md:pt-64 pb-32 md:pb-96 px-6 md:px-24 bg-black text-white min-h-screen">
      <div className="max-w-[1800px] mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-48 space-y-12 md:space-y-24">
          <div className="space-y-4 md:space-y-6 w-full md:w-auto">
             <h1 className="text-5xl sm:text-7xl md:text-[12vw] font-black tracking-tighter uppercase leading-[0.8] md:leading-[0.7]">Arquivo</h1>
             <p className="text-[9px] md:text-[11px] tracking-[0.6em] md:tracking-[1em] uppercase text-gold/40">Ciclo de Inventário // 2026</p>
          </div>
          
          <div className="flex flex-col items-end gap-12 w-full md:w-auto">
            <nav className="flex flex-wrap gap-4 md:gap-8 text-[8px] md:text-[10px] font-black tracking-[0.3em] md:tracking-[0.4em] uppercase w-full md:w-auto justify-start md:justify-end">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`transition-all pb-1 md:pb-2 border-b-2 ${categoryFilter === cat ? 'text-gold border-gold' : 'text-white/10 border-transparent hover:text-white/60'}`}
                >
                  {cat}
                </button>
              ))}
            </nav>
            
            <div className="flex gap-8 items-center">
               <span className="text-[8px] tracking-[0.4em] uppercase opacity-20">Filtrar Preço:</span>
               <select 
                onChange={(e) => setPriceFilter(e.target.value ? Number(e.target.value) : null)}
                className="bg-transparent border-b border-white/10 text-[9px] tracking-[0.2em] uppercase outline-none py-1"
               >
                 <option value="" className="bg-black">Até R$ ∞</option>
                 <option value="5000" className="bg-black">Até R$ 5.000</option>
                 <option value="10000" className="bg-black">Até R$ 10.000</option>
                 <option value="15000" className="bg-black">Até R$ 15.000</option>
               </select>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 md:gap-x-24 gap-y-20 md:gap-y-[40vh]">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative">
              <Link 
                to={`/product/${product.slug}`} 
                className="block"
              >
                <div className="space-y-8 md:space-y-16">
                  <div className="relative aspect-[3/4] overflow-hidden bg-zinc-950 border border-white/5 shadow-2xl">
                    <img 
                      src={product.imagens[0]} 
                      alt={product.nome} 
                      className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 transition-all duration-[2s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-6 left-6 text-[8px] md:text-[9px] tracking-[0.5em] md:tracking-[1em] uppercase opacity-20 font-bold">
                      {product.id}
                    </div>
                    {product.exclusivo && (
                      <div className="absolute top-6 right-6 bg-gold text-black px-4 py-1 text-[8px] font-black tracking-[0.2em] uppercase z-20">Exclusivo</div>
                    )}
                  </div>
                  
                  <div className="space-y-4 md:space-y-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline border-b border-white/5 pb-4 md:pb-8 gap-4">
                      <h3 className="text-3xl sm:text-4xl md:text-7xl font-serif-lux italic font-light tracking-tight group-hover:text-gold transition-colors leading-tight">
                        {product.nome}
                      </h3>
                      <span className="text-lg md:text-2xl font-light opacity-30 tracking-widest whitespace-nowrap">
                        R$ {product.preco.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-[9px] md:text-[10px] font-light tracking-[0.3em] md:tracking-[0.4em] uppercase text-white/20">
                        {product.categoria} // {product.colecao}
                      </p>
                      <span className="text-[8px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-all duration-1000 hidden md:block">Garantir Ativo</span>
                    </div>
                  </div>
                </div>
              </Link>
              
              {/* Controls */}
              <div className="absolute bottom-[30%] right-6 z-10 flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {/* Wishlist Toggle Button */}
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    onToggleWishlist(product.id);
                  }}
                  className={`w-12 h-12 flex items-center justify-center rounded-full border transition-all duration-500 ${wishlist.includes(product.id) ? 'bg-gold border-gold text-black' : 'bg-black/60 border-white/10 text-white hover:border-gold/40'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={wishlist.includes(product.id) ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>

                {/* Hide/Delete Button */}
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    if(confirm("Deseja ocultar este item do catálogo?")) onToggleHide(product.id);
                  }}
                  className="w-12 h-12 flex items-center justify-center rounded-full border bg-black/60 border-white/10 text-white hover:bg-red-900/40 hover:border-red-500 transition-all duration-500"
                  title="Ocultar do Catálogo"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
