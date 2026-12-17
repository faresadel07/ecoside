import { useRef, useState } from 'react';
import './App.css';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Cart, FloatingCartButton } from './components/Cart';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { useCart } from './hooks/useCart';

function App() {
  const menuRef = useRef<HTMLDivElement>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const { lines, addItem, increaseLine, decreaseLine, removeLine, clear, totalQty, total } = useCart();

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ecoside-dark text-white">
      <Hero onExplore={scrollToMenu} />
      <Menu ref={menuRef} onAdd={addItem} />
      <Location />
      <Footer />

      <FloatingCartButton totalQty={totalQty} total={total} onClick={() => setCartOpen(true)} />
      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lines={lines}
        total={total}
        totalQty={totalQty}
        onIncrease={increaseLine}
        onDecrease={decreaseLine}
        onRemove={removeLine}
        onClear={clear}
      />
    </div>
  );
}

export default App;
