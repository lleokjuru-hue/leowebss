
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-[40vh] pb-32 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between gap-32 mb-60">
          
          <div className="lg:w-1/2 space-y-24">
            <div className="flex items-center gap-10 group">
              <img 
                src="https://i.imgur.com/bTtd3fS.png" 
                alt="ZIDON Icon" 
                className="h-24 md:h-32 w-auto invert brightness-200 transition-all duration-1000 group-hover:rotate-[360deg]"
              />
              <span className="text-7xl md:text-[10vw] font-black tracking-tighter uppercase text-white leading-none group-hover:text-gold transition-colors">ZIDON</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif-lux italic text-white/10 leading-[1.1] max-w-2xl">
              Elevamos a alfaiataria ao status de <span className="text-gold/40">patrimônio pessoal imutável</span>.
            </h2>
          </div>
          
          <div className="lg:w-1/3 grid grid-cols-2 gap-16 md:gap-24">
            <div className="space-y-12">
              <span className="text-[10px] font-black tracking-[0.8em] text-gold/40 uppercase">MAPEAMENTO</span>
              <ul className="space-y-8 text-[11px] font-medium tracking-[0.4em] uppercase">
                <li><Link to="/shop" className="hover:text-gold transition-colors">Arquivo</Link></li>
                <li><Link to="/editorial" className="hover:text-gold transition-colors">Diretrizes</Link></li>
                <li><Link to="/about" className="hover:text-gold transition-colors">A Fundação</Link></li>
                <li><Link to="/manifesto" className="hover:text-gold transition-colors">Manifesto</Link></li>
              </ul>
            </div>
            <div className="space-y-12">
              <span className="text-[10px] font-black tracking-[0.8em] text-gold/40 uppercase">PROTOCOLO</span>
              <ul className="space-y-8 text-[11px] font-medium tracking-[0.4em] uppercase text-white/40">
                <li><a href="#" className="hover:text-gold transition-colors">Logística</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Ateliê de Ajustes</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-20 border-t border-white/5">
          <div className="space-y-4">
             <span className="text-[9px] tracking-[1em] uppercase opacity-20 block text-gold/60">© 2026 ZIDON OFFICIAL — SISTEMA DE AUTORIDADE PERMANENTE</span>
             <p className="text-[8px] tracking-[0.5em] uppercase opacity-10">Handmade with precision in Biella and São Paulo</p>
          </div>
          <div className="flex gap-16 items-center text-[10px] tracking-[0.6em] uppercase opacity-20">
            <span>Instagram</span>
            <span>LinkedIn</span>
            <span>WeChat</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
