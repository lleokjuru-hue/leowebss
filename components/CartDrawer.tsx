
import React from 'react';
import { CartItem } from '../types';
import { useNavigate } from 'react-router-dom';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string, size: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((acc, item) => acc + (item.preco * item.quantity), 0);
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/80 z-[70] transition-opacity duration-700 ${isOpen ? 'opacity-100 pointer-events-auto backdrop-blur-sm' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-zinc-950 z-[80] transform transition-transform duration-700 ease-in-out border-l border-white/10 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-12 h-full flex flex-col text-white">
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-xl font-mono-tech tracking-[0.2em] font-bold uppercase">Sacola de Itens</h2>
            <button onClick={onClose} className="hover:text-white/50 transition-colors uppercase text-[10px] font-mono-tech tracking-widest text-white/30">Fechar</button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-12 pr-4 custom-scrollbar">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center space-y-8 opacity-20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p className="text-[10px] italic py-10 text-center uppercase tracking-[0.5em] font-serif-lux">Acervo vazio no momento.</p>
              </div>
            ) : (
              items.map((item, idx) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-8 border-b border-white/5 pb-12 last:border-none">
                  <div className="w-28 aspect-[3/4] overflow-hidden bg-black border border-white/5">
                    <img src={item.imagens[0]} alt={item.nome} className="w-full h-full object-cover grayscale opacity-70" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <h3 className="text-[11px] font-mono-tech tracking-wider uppercase leading-relaxed">{item.nome}</h3>
                        <button 
                          onClick={() => onRemove(item.id, item.selectedSize)}
                          className="text-white/20 hover:text-white transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                      <p className="text-[9px] text-white/30 tracking-widest uppercase">Ref: {item.id} | TAM: {item.selectedSize} | QTD: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold tracking-widest text-white">R$ {item.preco.toLocaleString('pt-BR')}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-auto pt-12 border-t border-white/10 space-y-10">
            <div className="flex justify-between items-center text-xs tracking-[0.4em] font-mono-tech">
              <span className="text-white/30 uppercase font-bold">TOTAL DO ACERVO</span>
              <span className="font-bold text-white">R$ {total.toLocaleString('pt-BR')}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-white text-black py-6 text-[11px] font-mono-tech tracking-[0.6em] font-bold uppercase hover:bg-zinc-200 transition-colors disabled:opacity-20" 
              disabled={items.length === 0}
            >
              Confirmar Reserva
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
