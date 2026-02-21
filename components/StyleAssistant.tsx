
import React, { useState, useRef, useEffect } from 'react';
import { getStyleAdvice } from '../services/geminiService';
import { Message, Product } from '../types';
import { PRODUCTS } from '../constants';

interface StyleAssistantProps {
  products: Product[];
  wishlist: string[];
  onRemoveFromWishlist: (id: string) => void;
  hiddenProducts: string[];
  onRestoreProduct: (id: string) => void;
}

const StyleAssistant: React.FC<StyleAssistantProps> = ({ products, wishlist, onRemoveFromWishlist, hiddenProducts, onRestoreProduct }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'curadoria' | 'lixeira'>('chat');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Sessão de consultoria iniciada. Como posso aprimorar sua autoridade visual para este ciclo?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const selectedProducts = products.filter(p => wishlist.includes(p.id));
  const trashedProducts = products.filter(p => hiddenProducts.includes(p.id));

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeTab]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    
    const wishlistNames = selectedProducts.map(p => p.nome);
    const response = await getStyleAdvice(messages, input, wishlistNames);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  const copyHiddenIds = () => {
    const ids = hiddenProducts.join(', ');
    navigator.clipboard.writeText(`IDs para Remoção Permanente: ${ids}`);
    alert("IDs copiados! Por favor, cole-os no chat com o desenvolvedor.");
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-12 right-12 z-[110] bg-white text-black h-16 w-16 flex items-center justify-center rounded-full hover:scale-110 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.2)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      <div className={`fixed inset-y-0 right-0 z-[120] w-full md:w-[500px] bg-black border-l border-white/10 shadow-2xl transition-transform duration-700 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-12 border-b border-white/5 flex justify-between items-center bg-zinc-950">
          <div>
            <h3 className="text-xs font-bold tracking-[0.5em] uppercase text-white">Concierge Zidon</h3>
            <p className="text-[8px] text-white/30 tracking-widest uppercase mt-2">Protocolo de Inteligência V.2.6 // 2026</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/30 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/5 bg-zinc-950">
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-4 text-[8px] tracking-[0.3em] uppercase transition-colors ${activeTab === 'chat' ? 'text-white border-b border-white' : 'text-white/20 hover:text-white/40'}`}
          >
            Consulta
          </button>
          <button 
            onClick={() => setActiveTab('curadoria')}
            className={`flex-1 py-4 text-[8px] tracking-[0.3em] uppercase transition-colors ${activeTab === 'curadoria' ? 'text-white border-b border-white' : 'text-white/20 hover:text-white/40'}`}
          >
            Curadoria ({selectedProducts.length})
          </button>
          <button 
            onClick={() => setActiveTab('lixeira')}
            className={`flex-1 py-4 text-[8px] tracking-[0.3em] uppercase transition-colors ${activeTab === 'lixeira' ? 'text-white border-b border-white' : 'text-white/20 hover:text-white/40'}`}
          >
            Lixeira ({trashedProducts.length})
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          {activeTab === 'chat' && (
            <>
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-12 space-y-12 bg-black">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] space-y-3 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                      <span className="text-[8px] font-mono tracking-widest text-white/20 uppercase">
                        {m.role === 'user' ? 'Membro' : 'Inteligência'}
                      </span>
                      <p className={`text-sm leading-relaxed tracking-wide ${m.role === 'user' ? 'text-white font-medium' : 'text-white/60 font-serif-lux italic'}`}>
                        {m.text}
                      </p>
                    </div>
                  </div>
                ))}
                {isLoading && <div className="text-[10px] text-white/20 animate-pulse tracking-widest uppercase">Analisando padrão de estilo 2026...</div>}
              </div>

              <div className="p-8 bg-zinc-950 border-t border-white/10">
                <div className="relative group">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Digite sua consulta estética..."
                    className="w-full bg-black border border-white/10 py-6 px-8 text-[11px] tracking-[0.2em] uppercase text-white outline-none focus:border-white/40 transition-all"
                  />
                  <button 
                    onClick={handleSend}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-white transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'curadoria' && (
            <div className="flex-1 overflow-y-auto p-12 space-y-8 bg-black">
              {selectedProducts.length === 0 ? (
                <p className="text-[10px] text-white/20 uppercase tracking-widest text-center mt-20">Nenhuma peça selecionada.</p>
              ) : (
                <div className="grid grid-cols-3 gap-6">
                  {selectedProducts.map(product => (
                    <div key={product.id} className="relative group">
                      <div className="aspect-[3/4] overflow-hidden border border-white/10">
                        <img src={product.imagens[0]} alt={product.nome} className="w-full h-full object-cover grayscale opacity-60" />
                      </div>
                      <button 
                        onClick={() => onRemoveFromWishlist(product.id)}
                        className="absolute -top-2 -right-2 bg-white text-black rounded-full p-1 shadow-xl"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      <p className="text-[8px] text-white/40 uppercase tracking-tighter mt-2 truncate">{product.nome}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'lixeira' && (
            <div className="flex-1 overflow-y-auto p-12 space-y-12 bg-black">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold tracking-[0.4em] uppercase text-white">Itens para Exclusão</h4>
                <p className="text-[9px] text-white/30 leading-relaxed uppercase tracking-widest">Estes itens foram marcados para remoção do catálogo. Para exclusão permanente do código, envie os IDs abaixo.</p>
              </div>

              {trashedProducts.length === 0 ? (
                <p className="text-[10px] text-white/20 uppercase tracking-widest text-center mt-20">Lixeira vazia.</p>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-6">
                    {trashedProducts.map(product => (
                      <div key={product.id} className="relative group">
                        <div className="aspect-[3/4] overflow-hidden border border-red-900/20">
                          <img src={product.imagens[0]} alt={product.nome} className="w-full h-full object-cover grayscale opacity-20" />
                        </div>
                        <button 
                          onClick={() => onRestoreProduct(product.id)}
                          className="absolute -top-2 -right-2 bg-zinc-800 text-white rounded-full p-1 border border-white/10"
                          title="Restaurar"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={copyHiddenIds}
                    className="w-full py-6 border border-white/10 text-[10px] font-black tracking-[0.5em] uppercase hover:bg-white hover:text-black transition-all"
                  >
                    Copiar IDs para o Desenvolvedor
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StyleAssistant;
