import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";

export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    onAdd(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1100);
  }

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900 transition hover:-translate-y-1 hover:border-violet-400/40">
      <div className={`flex h-36 items-center justify-center bg-gradient-to-br ${product.gradient}`}>
        <span className="text-6xl drop-shadow-lg" role="img" aria-label={product.name}>{product.emoji}</span>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">{product.category}</p>
        <h3 className="mt-1 font-bold text-white">{product.name}</h3>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-lg font-extrabold text-white">{product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
          <button onClick={handleAdd} className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition ${added ? "bg-emerald-500 text-white" : "bg-violet-500 text-white hover:bg-violet-400"}`}>
            {added ? <Check size={16} /> : <ShoppingBag size={16} />}
            {added ? "Adicionado!" : "Adicionar"}
          </button>
        </div>
      </div>
    </article>
  );
}