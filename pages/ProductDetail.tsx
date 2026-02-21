
import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product, CartItem } from '../types';

interface ProductDetailProps {
  products: Product[];
  slug: string;
  onAddToCart: (item: CartItem) => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ products, slug, onAddToCart, wishlist, onToggleWishlist }) => {
  const product = useMemo(() => products.find(p => p.slug === slug), [slug, products]);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImg, setActiveImg] = useState(0);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) return alert("Protocolo: Selecione o tamanho para prosseguir.");
    onAddToCart({ ...product, selectedSize, quantity: 1 });
  };

  const isSelected = wishlist.includes(product.id);

  return (
    <div className="pt-32 pb-32 md:pb-64 px-6 md:px-24 bg-black text-white min-h-screen">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
        
        {/* GALERIA MONUMENTAL (LADO ESQUERDO) */}
        <div className="lg:col-span-8 flex flex-col gap-6 md:gap-8">
          <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950 border border-white/5 group shadow-2xl">
             <img 
               src={product.imagens[activeImg]} 
               className="w-full h-full object-cover grayscale brightness-110 group-hover:scale-105 transition-all duration-[2s] ease-out" 
               alt={product.nome} 
             />
             <div className="absolute bottom-6 left-6 text-[8px] md:text-[9px] tracking-[1em] uppercase opacity-20 font-bold">
               ZIDON ARCHIVE // HIGH RESOLUTION
             </div>
             
             {/* Wishlist Toggle Button on Main Image */}
             <button 
                onClick={() => onToggleWishlist(product.id)}
                className={`absolute top-6 right-6 z-10 w-16 h-16 flex items-center justify-center rounded-full border transition-all duration-500 ${isSelected ? 'bg-white border-white text-black' : 'bg-black/40 border-white/10 text-white hover:border-white/40'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isSelected ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 md:gap-8">
             {product.imagens.map((img, i) => (
               <button 
                key={i} 
                onClick={() => setActiveImg(i)}
                className={`aspect-[3/4] overflow-hidden border transition-all duration-700 ${activeImg === i ? 'border-white opacity-100' : 'border-white/5 opacity-30 hover:opacity-100'}`}
               >
                 <img src={img} className="w-full h-full object-cover grayscale" alt="View" />
               </button>
             ))}
          </div>
        </div>

        {/* INFO E CONTROLES (LADO DIREITO - STICKY) */}
        <div className="lg:col-span-4 space-y-12 md:space-y-24 lg:sticky lg:top-40 self-start">
          <header className="space-y-6 md:space-y-8">
            <div className="flex justify-between items-center text-[8px] md:text-[9px] font-black tracking-[0.5em] text-white/20 uppercase">
              <span>REF: {product.id}</span>
              <span className="flex items-center gap-2">
                <span className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full ${product.estoque > 0 ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></span>
                {product.estoque > 0 ? `DISPONÍVEL (${product.estoque} UNIDADES)` : 'ESGOTADO'}
              </span>
            </div>
            <h1 className="text-5xl md:text-8xl font-serif-lux italic font-light leading-[1] md:leading-[0.9] tracking-tighter">
              {product.nome}
            </h1>
            <p className="text-2xl md:text-3xl font-light tracking-widest text-gold">
              R$ {product.preco.toLocaleString('pt-BR')}
            </p>
          </header>

          <div className="h-[1px] bg-white/5"></div>

          <section className="space-y-8 md:space-y-10">
            <p className="text-sm md:text-base font-light text-white/40 leading-relaxed tracking-wide">
              {product.descricao_longa}
            </p>
            
            <div className="space-y-4 md:space-y-6">
              <h5 className="text-[9px] md:text-[10px] font-black tracking-[0.5em] uppercase text-white/20">Composição Têxtil</h5>
              <div className="flex flex-wrap gap-2 md:gap-4">
                {product.tecidos.map((t, i) => (
                  <span key={i} className="px-4 md:px-6 py-2 border border-white/10 text-[9px] md:text-[10px] tracking-widest uppercase text-white/60">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <div className="h-[1px] bg-white/5"></div>

          <section className="space-y-6 md:space-y-8">
            <div className="flex justify-between items-center">
               <h5 className="text-[9px] md:text-[10px] font-black tracking-[0.5em] uppercase text-white/20">Grade de Tamanhos</h5>
               <button className="text-[8px] tracking-[0.2em] uppercase text-white/30 border-b border-white/10">Guia de Medidas</button>
            </div>
            <div className="grid grid-cols-4 gap-2 md:gap-4">
              {product.tamanhos.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-4 md:py-6 text-[10px] md:text-[11px] font-black tracking-widest border transition-all duration-500 ${selectedSize === size ? 'bg-gold text-black border-gold' : 'border-white/5 hover:border-white/40 opacity-40 hover:opacity-100'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </section>

          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              disabled={product.estoque === 0}
              className="group relative flex-1 bg-gold text-black py-8 md:py-10 text-[11px] md:text-[12px] font-black tracking-[0.8em] uppercase overflow-hidden disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <span className="relative z-10">{product.estoque > 0 ? 'GARANTIR MINHA PEÇA' : 'INDISPONÍVEL'}</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
            </button>
            <button 
              onClick={() => onToggleWishlist(product.id)}
              className={`w-24 md:w-32 flex items-center justify-center border transition-all duration-500 ${isSelected ? 'bg-white border-white text-black' : 'border-white/10 text-white hover:border-gold/40'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isSelected ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          <footer className="pt-8 md:pt-12 space-y-4">
             <div className="flex items-center gap-4 opacity-10">
                <div className="h-[1px] flex-1 bg-white"></div>
                <span className="text-[8px] tracking-[0.8em] uppercase">ZIDON OFFICIAL</span>
                <div className="h-[1px] flex-1 bg-white"></div>
             </div>
             <p className="text-[8px] font-light tracking-[0.2em] md:tracking-[0.3em] uppercase opacity-20 text-center leading-loose">
               Logística segurada para todo o território nacional. <br/> Atendimento personalizado via concierge disponível.
             </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
