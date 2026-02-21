
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Checkout from './pages/Checkout';
import StyleAssistant from './components/StyleAssistant';
import Editorial from './pages/Editorial';
import Admin from './pages/Admin';
import { About, Manifesto } from './pages/Institutional';
import { CartItem, Product } from './types';
import { PRODUCTS as INITIAL_PRODUCTS } from './constants';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hiddenProducts, setHiddenProducts] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync with localStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem('zidon_products');
    const savedCart = localStorage.getItem('zidon_cart');
    const savedWishlist = localStorage.getItem('zidon_wishlist');
    const savedHidden = localStorage.getItem('zidon_hidden');
    
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedHidden) setHiddenProducts(JSON.parse(savedHidden));
  }, []);

  useEffect(() => {
    localStorage.setItem('zidon_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('zidon_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('zidon_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('zidon_hidden', JSON.stringify(hiddenProducts));
  }, [hiddenProducts]);

  const addToCart = (item: CartItem) => {
    const product = products.find(p => p.id === item.id);
    if (!product || product.estoque <= 0) {
      alert("Protocolo: Item sem estoque disponível.");
      return;
    }

    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.selectedSize === item.selectedSize);
      if (existing) {
        return prev.map(i => i.id === item.id && i.selectedSize === item.selectedSize 
          ? { ...i, quantity: i.quantity + 1 } 
          : i);
      }
      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const handlePurchase = (items: CartItem[]) => {
    setProducts(prev => prev.map(p => {
      const cartItem = items.find(item => item.id === p.id);
      if (cartItem) {
        return { ...p, estoque: Math.max(0, p.estoque - cartItem.quantity) };
      }
      return p;
    }));
    setCart([]);
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleHideProduct = (id: string) => {
    setHiddenProducts(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(i => !(i.id === id && i.selectedSize === size)));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-black text-white">
        <Navbar onOpenCart={() => setIsCartOpen(true)} cartCount={cartCount} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home products={products} />} />
            <Route path="/shop" element={<Shop products={products} wishlist={wishlist} onToggleWishlist={toggleWishlist} hiddenProducts={hiddenProducts} onToggleHide={toggleHideProduct} />} />
            <Route path="/product/:slug" element={<ProductDetailWrapper products={products} onAddToCart={addToCart} wishlist={wishlist} onToggleWishlist={toggleWishlist} />} />
            <Route path="/checkout" element={<Checkout cart={cart} onPurchase={handlePurchase} />} />
            <Route path="/editorial" element={<Editorial />} />
            <Route path="/about" element={<About />} />
            <Route path="/manifesto" element={<Manifesto />} />
            <Route path="/admin" element={<Admin products={products} onUpdateProduct={updateProduct} onAddProduct={() => {}} />} />
          </Routes>
        </main>

        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cart} 
          onRemove={removeFromCart}
        />
        
        <StyleAssistant 
          products={products}
          wishlist={wishlist} 
          onRemoveFromWishlist={(id) => toggleWishlist(id)} 
          hiddenProducts={hiddenProducts}
          onRestoreProduct={(id) => toggleHideProduct(id)}
        />
        <Footer />
      </div>
    </HashRouter>
  );
};

// Helper to access route params
import { useParams } from 'react-router-dom';
const ProductDetailWrapper: React.FC<{
  products: Product[],
  onAddToCart: (item: CartItem) => void, 
  wishlist: string[], 
  onToggleWishlist: (id: string) => void
}> = ({products, onAddToCart, wishlist, onToggleWishlist}) => {
  const { slug } = useParams<{slug: string}>();
  return <ProductDetail products={products} slug={slug || ''} onAddToCart={onAddToCart} wishlist={wishlist} onToggleWishlist={onToggleWishlist} />;
};

export default App;
