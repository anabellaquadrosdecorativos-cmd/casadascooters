import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminModal } from './components/AdminModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Toast } from './components/Toast';
import { WorkshopSection } from './components/WorkshopSection';
import {
  DEFAULT_PRODUCTS,
  loadStoredProducts,
  saveProducts,
  type Product,
  type ProductCategory,
} from './data/catalog';

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => loadStoredProducts());
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('todos');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [adminMode, setAdminMode] = useState<'closed' | 'login' | 'dashboard'>('closed');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (adminMode !== 'closed') setAdminMode('closed');
        else if (isCartOpen) setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [adminMode, isCartOpen]);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`${product.name} adicionado ao orçamento.`);
  };

  const handleUpdateQty = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('Orçamento limpo.');
  };

  const handleSellItem = (productId: number) => {
    setProducts((prev) => {
      const next = prev.map((p) =>
        p.id === productId && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p
      );
      saveProducts(next);
      return next;
    });
  };

  const handleRestockItem = (productId: number) => {
    setProducts((prev) => {
      const next = prev.map((p) =>
        p.id === productId ? { ...p, stock: p.stock + 1 } : p
      );
      saveProducts(next);
      return next;
    });
  };

  const handleResetStock = () => {
    setProducts(DEFAULT_PRODUCTS);
    saveProducts(DEFAULT_PRODUCTS);
    showToast('Estoque restaurado para os valores iniciais.');
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f7] text-[#0f1715]">
      <Header cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          products={products}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToCart={handleAddToCart}
        />
        <WorkshopSection onNotify={showToast} />
      </main>

      <Footer onOpenAdmin={() => setAdminMode('login')} />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClear={handleClearCart}
        onNotify={showToast}
      />

      <AdminModal
        mode={adminMode}
        products={products}
        onClose={() => setAdminMode('closed')}
        onLoginSuccess={() => setAdminMode('dashboard')}
        onSellItem={handleSellItem}
        onRestockItem={handleRestockItem}
        onResetStock={handleResetStock}
        onNotify={showToast}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
