
import React from 'react';

export const About: React.FC = () => (
  <div className="pt-40 px-8 max-w-7xl mx-auto space-y-40 pb-40 bg-black text-white">
    <div className="text-center space-y-12">
      <span className="text-[10px] font-black tracking-[1em] text-gold uppercase">A Fundação</span>
      <h1 className="text-6xl md:text-[10vw] font-black tracking-tighter uppercase leading-tight text-white">ZIDON</h1>
      <p className="text-xl md:text-3xl font-serif-lux italic text-white/40 max-w-4xl mx-auto leading-relaxed">
        "Não vestimos corpos. Armamos identidades. A ZIDON é a fronteira final entre o vestuário e a autoridade absoluta."
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-24 items-center">
      <div className="aspect-[3/4] overflow-hidden bg-zinc-950 border border-white/5 shadow-2xl">
        <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-60" alt="Origem" />
      </div>
      <div className="space-y-12 text-white/40 leading-loose">
        <h3 className="text-3xl font-black tracking-widest uppercase text-white">Nossa Gênese</h3>
        <p className="text-[12px] md:text-[14px] tracking-[0.2em] uppercase leading-[2.5]">
          A ZIDON nasceu da recusa. Recusa ao efêmero, ao barulhento e ao medíocre. Em um mundo saturado de logos vazios, decidimos retornar ao rigor da forma e à supremacia da fibra. 
        </p>
        <p className="text-[12px] md:text-[14px] tracking-[0.2em] uppercase leading-[2.5]">
          Nossas peças são concebidas como estruturas arquitetônicas. Cada corte é uma decisão estratégica. Cada botão é um ponto de controle. Vestimos o homem que não busca aprovação, mas que impõe sua presença através da excelência silenciosa.
        </p>
        <div className="pt-8">
           <span className="text-gold text-[10px] tracking-[0.8em] font-black uppercase">Autoridade é Silenciosa.</span>
        </div>
      </div>
    </div>

    <div className="py-40 border-y border-white/5 text-center space-y-12">
       <h2 className="text-4xl md:text-6xl font-serif-lux italic tracking-tighter">Compromisso com a Exclusividade</h2>
       <p className="text-[11px] md:text-[13px] tracking-[0.5em] uppercase opacity-30 max-w-3xl mx-auto leading-loose">
         Nossas tiragens são deliberadamente limitadas. Não buscamos escala global, buscamos relevância absoluta para um círculo restrito de indivíduos que compreendem o valor do tempo e da precisão.
       </p>
    </div>
  </div>
);

export const Manifesto: React.FC = () => (
  <div className="pt-40 px-8 max-w-5xl mx-auto min-h-screen flex flex-col justify-center pb-40 text-center bg-black text-white">
    <span className="text-[10px] font-black tracking-[1.2em] text-gold uppercase mb-24">O Manifesto de Domínio</span>
    <div className="space-y-24">
      <h2 className="text-5xl md:text-8xl font-serif-lux italic leading-tight text-white/90 tracking-tighter">
        "O luxo não é um privilégio. <br/> É uma postura de comando."
      </h2>
      <div className="w-24 h-[1px] bg-gold mx-auto opacity-40"></div>
      <div className="grid md:grid-cols-2 gap-20 text-left text-[11px] md:text-[13px] text-white/30 leading-[2.5] uppercase tracking-[0.3em] font-medium">
        <p>Rejeitamos a moda como entretenimento. Para a ZIDON, o vestuário é uma ferramenta de poder. Acreditamos que a masculinidade contemporânea é definida pela clareza de propósito e pela qualidade absoluta do que se carrega sobre a pele.</p>
        <p>Não seguimos tendências; nós as ignoramos. Criamos peças que se tornam patrimônios pessoais. Uma armadura para os desafios da liderança, mantendo a elegância imutável em qualquer cenário de alta pressão.</p>
      </div>
      <div className="pt-20">
         <span className="text-[12px] tracking-[2em] uppercase font-black opacity-10">ZIDON — ABSOLUTE AUTHORITY</span>
      </div>
    </div>
  </div>
);

export const CreationProcess: React.FC = () => (
  <div className="pt-40 px-8 max-w-7xl mx-auto space-y-32 pb-40 bg-black text-white">
    <div className="text-center">
       <span className="text-[10px] font-mono-tech tracking-[0.5em] text-white/30 uppercase mb-8 block">Engenharia Têxtil</span>
       <h1 className="text-5xl font-mono-tech tracking-widest uppercase text-white font-bold">Processo de Criação</h1>
    </div>
    
    <div className="grid md:grid-cols-3 gap-12">
      {[
        { step: "01", title: "Pesquisa de Fibra", desc: "Viajamos às fiações de Biella e aos campos de algodão do Peru para selecionar fibras de pureza absoluta." },
        { step: "02", title: "Modelagem", desc: "Nossos designers utilizam técnicas de alfaiataria desestruturada que se adaptam ao movimento natural do corpo." },
        { step: "03", title: "Rigor Artesanal", desc: "Cada lote é produzido em escala reduzida, revisado manualmente para garantir perfeição em cada ponto." }
      ].map((item, i) => (
        <div key={i} className="p-12 bg-zinc-950 border border-white/5 space-y-8 group hover:border-white/20 transition-all duration-700">
          <span className="text-4xl font-mono-tech text-white/5 transition-colors group-hover:text-white/10">{item.step}</span>
          <h4 className="text-lg font-mono-tech tracking-widest uppercase text-white font-bold">{item.title}</h4>
          <p className="text-sm text-white/30 leading-relaxed uppercase tracking-wider font-mono-tech">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const FAQ: React.FC = () => (
  <div className="pt-40 px-8 max-w-4xl mx-auto min-h-screen pb-40 bg-black text-white">
    <h1 className="text-4xl font-mono-tech tracking-[0.3em] uppercase mb-24 text-center font-bold">Suporte</h1>
    <div className="space-y-16">
      {[
        { q: "Qual a origem dos materiais?", a: "Nossa lã é 100% de proveniência italiana (Biella) e nosso algodão Pima é cultivado organicamente no Peru." },
        { q: "Logística Global", a: "Operamos com logística premium. Entregas em grandes centros urbanos ocorrem em até 48h com embalagem protetora." },
        { q: "Serviço de Ajustes", a: "Peças da coleção Black Label incluem serviço de ajuste personalizado. Consulte nosso Concierge de Estilo para agendamento." }
      ].map((item, i) => (
        <div key={i} className="border-b border-white/5 pb-16 last:border-none">
          <h3 className="text-xs font-mono-tech tracking-[0.3em] uppercase mb-6 text-white/60 font-bold">{item.q}</h3>
          <p className="text-sm text-white/30 leading-relaxed font-mono-tech uppercase tracking-wider">{item.a}</p>
        </div>
      ))}
    </div>
  </div>
);
