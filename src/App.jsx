import { useState } from "react";
import { ShoppingBag, Sparkles } from "lucide-react";
import Counter from "./components/Counter";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

const products = [
  { id: 1, name: "Fone Bluetooth", category: "Áudio", price: 189.9, emoji: "🎧", gradient: "from-violet-500/30 to-indigo-500/10" },
  { id: 2, name: "Smartwatch Fit", category: "Acessórios", price: 249.9, emoji: "⌚", gradient: "from-cyan-500/30 to-blue-500/10" },
  { id: 3, name: "Teclado Mecânico", category: "Setup", price: 329.9, emoji: "⌨️", gradient: "from-fuchsia-500/30 to-violet-500/10" },
  { id: 4, name: "Mouse Gamer", category: "Setup", price: 119.9, emoji: "🖱️", gradient: "from-emerald-500/30 to-teal-500/10" },
];

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) => currentCart
      .map((item) => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0));
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950 via-slate-950 to-slate-950 px-4 py-8 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-200"><Sparkles size={14} /> React + useState + Tailwind CSS</div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Loja <span className="text-violet-400">Interativa</span></h1>
            <p className="mt-2 max-w-xl text-sm text-slate-400">Explore os produtos, monte seu carrinho e finalize seu pedido. Tudo atualizado em tempo real.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400"><ShoppingBag size={17} /> Demonstração de estado e eventos</div>
        </header>

        <div className="mb-7"><Counter /></div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
          <section>
            <div className="mb-4 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Parte 2 · Mini projeto</p>
                <h2 className="mt-1 text-2xl font-bold text-white">Produtos em destaque</h2>
              </div>
              <span className="text-xs text-slate-500">{products.length} produtos</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {products.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}
            </div>
          </section>

          <aside className="space-y-5">
            <Cart items={cart} onAdd={addToCart} onRemove={removeFromCart} onClear={() => setCart([])} />
            <Checkout disabled={cart.length === 0} onFinish={() => setCart([])} />
          </aside>
        </div>

        <footer className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-slate-500">Projeto acadêmico · React useState · Imutabilidade · Tailwind CSS</footer>
      </div>
    </main>
  );
}