
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onOpenCart: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenCart, cartCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] px-4 md:px-16 flex justify-between items-center transition-all duration-[1s] ease-in-out h-20 md:h-28 ${isScrolled ? 'bg-black/95 backdrop-blur-3xl h-16 md:h-20 border-b border-white/5' : 'bg-transparent'}`}>
      
      {/* BRANDING */}
      <Link to="/" className="flex items-center gap-3 md:gap-6 group">
        <img 
          src="https://i.imgur.com/bTtd3fS.png" 
          alt="ZIDON Icon" 
          className="h-6 md:h-10 w-auto invert brightness-200 transition-all duration-700 group-hover:rotate-[360deg]"
        />
        <span className="text-lg md:text-3xl font-black tracking-[0.2em] uppercase text-white leading-none group-hover:text-gold transition-colors">ZIDON</span>
      </Link>

      {/* UTILITIES */}
      <div className="flex gap-6 md:gap-12 items-center">
        <Link to="/shop" className="text-[8px] md:text-[9px] font-black tracking-[0.4em] md:tracking-[0.6em] uppercase text-white/40 hover:text-gold transition-all">
          COLEÇÃO
        </Link>
        <button 
          onClick={onOpenCart}
          className="group text-[8px] md:text-[9px] font-black tracking-[0.4em] md:tracking-[0.6em] uppercase text-white/40 hover:text-gold transition-all flex items-center gap-2 md:gap-4"
        >
          <span className="hidden sm:inline">ACERVO</span>
          <div className="relative flex items-center justify-center">
            <span className="bg-gold text-black px-2 md:px-3 py-0.5 md:py-1 text-[9px] md:text-[10px] font-black">{cartCount}</span>
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
