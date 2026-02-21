
import React from 'react';

const Editorial: React.FC = () => {
  return (
    <div className="pt-40 px-8 max-w-7xl mx-auto space-y-40 pb-40 bg-black text-white">
      <div className="text-center space-y-8">
        <span className="text-[10px] font-mono-tech tracking-[0.6em] text-white/20 uppercase">O Diário</span>
        <h1 className="text-6xl md:text-8xl font-mono-tech tracking-[0.1em] uppercase text-white font-bold">Diretriz de Estilo</h1>
      </div>

      <article className="grid md:grid-cols-2 gap-20 items-center">
        <div className="space-y-10">
          <span className="text-[10px] font-mono-tech tracking-[0.4em] text-white/20 uppercase">Volume I</span>
          <h2 className="text-4xl font-mono-tech tracking-widest uppercase leading-tight font-bold">A Anatomia do Smoking Impecável</h2>
          <p className="text-white/40 leading-loose font-serif-lux italic text-lg">"Vestir-se para uma gala não é sobre conformidade, mas sobre a busca pela excelência absoluta."</p>
          <p className="text-white/30 leading-loose text-sm font-mono-tech uppercase tracking-widest">O Smoking Silk Peak da ZIDON foi projetado para capturar a luz e a atenção de forma equilibrada. Aprenda a harmonizar o brilho da lapela com a opacidade da camisa em algodão Pima.</p>
          <div className="w-12 h-[1px] bg-white/10"></div>
          <p className="text-xs text-white/20 uppercase tracking-widest font-mono-tech">3 Min de Leitura</p>
        </div>
        <div className="aspect-[3/4] overflow-hidden bg-zinc-950 border border-white/5">
          <img src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60 hover:opacity-100 transition-all duration-[1.5s]" alt="Detalhe do Terno" />
        </div>
      </article>

      <article className="grid md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1 aspect-[3/4] overflow-hidden bg-zinc-950 border border-white/5">
          <img src="https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60 hover:opacity-100 transition-all duration-[1.5s]" alt="Luxo Casual" />
        </div>
        <div className="order-1 md:order-2 space-y-10">
          <span className="text-[10px] font-mono-tech tracking-[0.4em] text-white/20 uppercase">Volume II</span>
          <h2 className="text-4xl font-mono-tech tracking-widest uppercase leading-tight font-bold">Luxo Casual: O Novo Padrão Executivo</h2>
          <p className="text-white/30 leading-loose text-sm font-mono-tech uppercase tracking-widest">Como transitar da sala de reuniões para um evento noturno sem perder a autoridade. A combinação da Bota Chelsea Nero com alfaiataria de lã leve é o uniforme do líder contemporâneo que valoriza a versatilidade sem abrir mão do rigor técnico.</p>
          <div className="w-12 h-[1px] bg-white/10"></div>
          <p className="text-xs text-white/20 uppercase tracking-widest font-mono-tech">5 Min de Leitura</p>
        </div>
      </article>
      
      <div className="text-center py-20 border-y border-white/5">
        <p className="text-sm font-serif-lux italic text-white/30 mb-8">Deseja uma consultoria personalizada para seu próximo evento?</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-[10px] font-mono-tech tracking-[0.6em] text-white uppercase hover:text-white/60 transition-colors font-bold border-b border-white pb-2">Consultar Concierge ZIDON</button>
      </div>
    </div>
  );
};

export default Editorial;
