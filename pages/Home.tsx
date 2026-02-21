
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
}

const Home: React.FC<HomeProps> = ({ products }) => {
  const featured = products.filter(p => p.destaque);
  
  return (
    <div className="w-full bg-black text-white overflow-x-hidden">
      {/* SECTION 01: MONOLITHIC HERO */}
      <section className="relative h-[100vh] flex flex-col justify-center items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1617130863154-964ff3e44584?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover scale-110 opacity-60 grayscale brightness-[0.7] transition-transform duration-[10s] ease-out hover:scale-100"
            alt="ZIDON Absolute Authority"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black"></div>
        </div>

        <div className="relative z-10 text-center flex flex-col items-center px-6">
          <div className="reveal space-y-6 mb-12 md:mb-20">
             <span className="text-[10px] md:text-[12px] tracking-[1.5em] md:tracking-[2.5em] uppercase text-gold block font-black">ZIDON OFFICIAL</span>
             <h1 className="text-huge uppercase leading-none select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
               ZIDON NÃO É ROUPA.<br/>É POSTURA.
             </h1>
          </div>
          
          <div className="reveal delay-500 max-w-3xl">
            <h2 className="text-xl md:text-3xl font-serif-lux italic tracking-[0.4em] md:tracking-[0.6em] uppercase text-white/60 mb-12">
              Autoridade começa na imagem.
            </h2>
          </div>

          <div className="mt-12 md:mt-24 reveal delay-700 w-full md:w-auto px-4">
            <Link to="/shop" className="group relative block md:inline-block px-16 md:px-24 py-6 md:py-10 border border-gold/40 overflow-hidden transition-all duration-1000 hover:border-gold">
               <span className="relative z-10 text-[10px] md:text-[12px] font-black tracking-[1.2em] uppercase transition-colors group-hover:text-black">Explorar Coleção</span>
               <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-1000 ease-out"></div>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-30 flex flex-col items-center gap-4 animate-bounce">
           <div className="w-[1px] h-16 bg-gold"></div>
           <span className="text-[9px] tracking-[0.5em] uppercase text-gold">Descender</span>
        </div>
      </section>

      {/* SECTION 02: THE MANIFESTO */}
      <section className="py-40 md:py-[50vh] px-6 md:px-32 bg-white text-black relative">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[15vw] font-black opacity-[0.03] select-none pointer-events-none uppercase tracking-tighter">Manifesto</div>
        <div className="max-w-screen-xl mx-auto flex flex-col items-center text-center space-y-20 md:space-y-40 relative z-10">
          <div className="space-y-10 md:space-y-16 max-w-6xl">
            <span className="text-[10px] md:text-[12px] tracking-[1em] uppercase opacity-40 font-black">Protocolo de Permanência</span>
            <h2 className="text-5xl sm:text-7xl md:text-[9vw] font-serif-lux italic leading-[1] md:leading-[0.8] tracking-tighter">
              Respeito não se compra.<br className="hidden md:block"/> <span className="text-black/30">Se veste.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-20 text-left">
            <p className="text-[12px] md:text-[15px] font-medium leading-[2.5] md:leading-[2.8] tracking-[0.4em] md:tracking-[0.6em] uppercase text-black/60">
              Não criamos coleções passageiras. Construímos um arquivo de autoridade. Peças desenhadas para dominar décadas, não temporadas. O rigor têxtil italiano em harmonia com a precisão do design que impõe respeito imediato.
            </p>
            <p className="text-[12px] md:text-[15px] font-medium leading-[2.5] md:leading-[2.8] tracking-[0.4em] md:tracking-[0.6em] uppercase text-black/60">
              A ZIDON é a decisão de quem não aceita o comum. Cada costura é um cálculo de poder. Cada fibra é selecionada para garantir que sua presença seja a única coisa que as pessoas lembrem.
            </p>
          </div>
          <div className="pt-20 border-t border-black/5 w-full flex justify-center">
             <span className="text-[11px] tracking-[1.5em] uppercase font-black opacity-20">Presença é decisão.</span>
          </div>
        </div>
      </section>

      {/* SECTION 03: ESSÊNCIA ZIDON */}
      <section className="py-40 md:py-80 bg-black px-6 border-y border-white/5">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-32 md:mb-60 space-y-8">
            <span className="text-gold text-[10px] tracking-[1.2em] uppercase font-black">Os Pilares</span>
            <h3 className="text-5xl md:text-[8vw] font-black tracking-tighter uppercase leading-none">Essência ZIDON.</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 md:gap-24">
            {[
              { title: "Autoridade", desc: "O vestuário como ferramenta de comando. Cortes precisos que projetam confiança e exigem respeito antes da primeira palavra." },
              { title: "Exclusividade", desc: "Peças numeradas e tiragens limitadas. O luxo de possuir o que poucos podem sequer desejar." },
              { title: "Presença", desc: "A capacidade de dominar o ambiente através da imagem. Uma silhueta que permanece na memória coletiva." }
            ].map((pilar, i) => (
              <div key={i} className="group p-12 md:p-20 border border-white/5 hover:border-gold/30 transition-all duration-1000 space-y-12 bg-zinc-950/30">
                <span className="text-6xl md:text-8xl font-serif-lux italic text-white/5 group-hover:text-gold/10 transition-colors duration-1000">0{i+1}</span>
                <h4 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-gold/80">{pilar.title}</h4>
                <p className="text-[11px] md:text-[13px] leading-loose tracking-[0.3em] uppercase text-white/30 group-hover:text-white/60 transition-colors duration-1000">
                  {pilar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: CURATED SELECTION */}
      <section className="py-32 md:py-80 bg-black px-6">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 md:mb-48 border-b border-white/5 pb-8 md:pb-20 gap-8">
             <h3 className="text-5xl md:text-[10vw] font-black tracking-tighter uppercase leading-none">Destaques</h3>
             <Link to="/shop" className="text-[10px] md:text-[11px] font-black tracking-[0.6em] md:tracking-[0.8em] uppercase text-gold/40 hover:text-gold transition-all">Ver Coleção Completa</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-32">
            {featured.map((p) => (
              <Link to={`/product/${p.slug}`} key={p.id} className="group space-y-8 md:space-y-16">
                <div className="relative aspect-[3/5] overflow-hidden bg-zinc-950 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
                  <img 
                    src={p.imagens[0]} 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 transition-all duration-[2s] ease-out group-hover:scale-105" 
                    alt={p.nome} 
                  />
                  <div className="absolute top-10 left-10 text-[8px] tracking-[0.5em] uppercase opacity-30">Ref: {p.id}</div>
                  {p.exclusivo && (
                    <div className="absolute top-10 right-10 bg-gold text-black px-4 py-1 text-[8px] font-black tracking-[0.2em] uppercase">Exclusivo</div>
                  )}
                </div>
                <div className="space-y-4 text-center">
                   <h4 className="text-3xl md:text-6xl font-serif-lux italic font-light tracking-tight group-hover:text-gold transition-colors duration-700">{p.nome}</h4>
                   <span className="block text-[11px] md:text-[13px] font-bold tracking-[0.4em] uppercase opacity-40">R$ {p.preco.toLocaleString()}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 bg-zinc-950 text-center border-t border-white/5">
         <h2 className="text-huge opacity-[0.02] select-none pointer-events-none mb-[-5vh]">VISTA AUTORIDADE</h2>
         <div className="relative z-10 space-y-12">
            <p className="text-[12px] tracking-[1.5em] uppercase text-gold/60">Presença é decisão.</p>
            <Link to="/shop" className="inline-block border-b border-gold pb-4 text-[11px] font-black tracking-[1em] uppercase hover:text-gold transition-colors">Entrar no Arquivo</Link>
         </div>
      </section>
    </div>
  );
};

export default Home;
