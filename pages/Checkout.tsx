
import React, { useState } from 'react';
import { CartItem } from '../types';
import { Link } from 'react-router-dom';

interface CheckoutProps {
  cart: CartItem[];
  onPurchase: (items: CartItem[]) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onPurchase }) => {
  const [isFinished, setIsFinished] = useState(false);
  const total = cart.reduce((acc, item) => acc + (item.preco * item.quantity), 0);

  const handleFinish = () => {
    onPurchase(cart);
    setIsFinished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isFinished) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 text-center space-y-12">
        <div className="w-24 h-24 border border-gold rounded-full flex items-center justify-center animate-pulse">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-serif-lux italic tracking-tighter">Aquisição Confirmada.</h1>
          <p className="text-[10px] md:text-[12px] tracking-[0.8em] uppercase opacity-40 max-w-md mx-auto leading-loose">
            Sua reserva foi processada com sucesso. Nosso concierge entrará em contato para os protocolos finais de entrega.
          </p>
        </div>
        <Link to="/shop" className="border-b border-gold pb-2 text-[10px] font-black tracking-[0.5em] uppercase hover:text-gold transition-colors">Retornar ao Arquivo</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-40 flex flex-col items-center justify-center bg-black space-y-10">
        <h2 className="text-xl font-mono-tech tracking-[0.3em] uppercase opacity-30 text-white">Sua Sacola está vazia</h2>
        <Link to="/shop" className="bg-gold text-black px-12 py-5 text-[10px] font-black tracking-[0.5em] uppercase hover:bg-white transition-colors">Ir para o Arquivo</Link>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-40 px-8 max-w-7xl mx-auto bg-black text-white min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
        
        {/* Checkout Form */}
        <div className="lg:col-span-7 space-y-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">Checkout</h1>
              <p className="text-[9px] tracking-[0.5em] uppercase opacity-20">Protocolo de Liquidação // Z-SECURE</p>
            </div>
            
            <section className="space-y-10">
              <h3 className="text-[10px] font-black tracking-[0.5em] text-gold/60 uppercase border-b border-white/5 pb-4">Logística de Entrega</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[8px] uppercase opacity-30 tracking-widest">Nome Completo</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] font-medium tracking-widest focus:border-gold outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] uppercase opacity-30 tracking-widest">E-mail Institucional</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] font-medium tracking-widest focus:border-gold outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] uppercase opacity-30 tracking-widest">CEP</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] font-medium tracking-widest focus:border-gold outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[8px] uppercase opacity-30 tracking-widest">Endereço de Destino</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] font-medium tracking-widest focus:border-gold outline-none transition-all" />
                </div>
              </div>
            </section>

            <section className="space-y-10">
              <h3 className="text-[10px] font-black tracking-[0.5em] text-gold/60 uppercase border-b border-white/5 pb-4">Método de Liquidação</h3>
              <div className="p-10 bg-zinc-950 border border-white/5 space-y-8">
                 <div className="flex justify-between items-center">
                    <div className="flex gap-4 items-center opacity-40">
                       <div className="w-12 h-8 bg-white/10 rounded"></div>
                       <div className="w-12 h-8 bg-white/10 rounded"></div>
                       <span className="text-[9px] font-black tracking-widest text-white">VISA / MASTERCARD / AMEX</span>
                    </div>
                    <span className="text-[8px] tracking-[0.2em] uppercase text-gold">Criptografia Ativa</span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[8px] uppercase opacity-30 tracking-widest">Número do Cartão</label>
                      <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] font-medium tracking-widest focus:border-gold outline-none transition-all placeholder:text-white/10" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[8px] uppercase opacity-30 tracking-widest">Validade</label>
                        <input type="text" placeholder="MM/AA" className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] font-medium tracking-widest focus:border-gold outline-none transition-all placeholder:text-white/10" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] uppercase opacity-30 tracking-widest">CVV</label>
                        <input type="text" placeholder="XXX" className="w-full bg-transparent border-b border-white/10 py-4 text-[11px] font-medium tracking-widest focus:border-gold outline-none transition-all placeholder:text-white/10" />
                      </div>
                    </div>
                 </div>
              </div>
            </section>

            <button 
              onClick={handleFinish}
              className="group relative w-full bg-gold text-black py-8 text-[11px] font-black tracking-[0.8em] uppercase overflow-hidden active:scale-[0.98] transition-transform"
            >
              <span className="relative z-10">Finalizar Aquisição</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5 bg-zinc-950 p-12 border border-white/5 self-start space-y-12 shadow-2xl">
          <div className="flex justify-between items-baseline">
            <h3 className="text-[10px] font-black tracking-[0.5em] uppercase text-white">Resumo da Ordem</h3>
            <span className="text-[8px] text-white/20 uppercase tracking-widest">{cart.length} Itens</span>
          </div>
          
          <div className="space-y-10">
            {cart.map((item, i) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-8">
                <div className="w-20 h-28 bg-black border border-white/5 overflow-hidden">
                   <img src={item.imagens[0]} className="w-full h-full object-cover grayscale opacity-70" alt={item.nome} />
                </div>
                <div className="flex-1 space-y-3 flex flex-col justify-center">
                  <h4 className="text-[11px] font-bold tracking-widest uppercase text-white">{item.nome}</h4>
                  <p className="text-[9px] text-white/40 tracking-widest uppercase">TAM: {item.selectedSize} / QTD: {item.quantity}</p>
                  <p className="text-[11px] font-black text-gold">R$ {item.preco.toLocaleString('pt-BR')}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-10 space-y-6">
             <div className="flex justify-between text-[10px] tracking-widest uppercase">
               <span className="text-white/30">Subtotal</span>
               <span className="text-white">R$ {total.toLocaleString('pt-BR')}</span>
             </div>
             <div className="flex justify-between text-[10px] tracking-widest uppercase">
               <span className="text-white/30">Logística Premium</span>
               <span className="text-gold">Cortesia ZIDON</span>
             </div>
             <div className="flex justify-between text-lg tracking-[0.2em] uppercase font-black pt-6 border-t border-white/10">
               <span className="text-white/40">Total</span>
               <span className="text-white">R$ {total.toLocaleString('pt-BR')}</span>
             </div>
          </div>
          
          <div className="pt-8 text-center">
             <p className="text-[8px] tracking-[0.3em] uppercase opacity-20 leading-loose">
               Ao finalizar, você concorda com nossos protocolos de exclusividade e termos de serviço de luxo.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
