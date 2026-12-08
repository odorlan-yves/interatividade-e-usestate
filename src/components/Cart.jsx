import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

const money = (value) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Cart({ items, onAdd, onRemove, onClear }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Seu pedido</p>
          <h2 className="mt-1 flex items-center gap-2 text-xl font-bold text-white"><ShoppingCart size={20} /> Carrinho <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs text-violet-200">{quantity}</span></h2>
        </div>
        {items.length > 0 && <button onClick={onClear} className="text-xs font-semibold text-slate-400 hover:text-rose-300">Limpar tudo</button>}
      </div>
      {items.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
          <ShoppingCart className="mx-auto text-slate-600" size={30} />
          <p className="mt-3 font-medium text-slate-300">Seu carrinho está vazio</p>
          <p className="mt-1 text-sm text-slate-500">Adicione produtos para começar.</p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-white/10">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-2xl">{item.emoji}</div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs text-slate-400">{money(item.price)} cada</p>
              </div>
              <div className="flex items-center gap-2">
                <button aria-label={`Diminuir quantidade de ${item.name}`} onClick={() => onRemove(item.id)} className="rounded-md bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"><Minus size={13} /></button>
                <span className="w-4 text-center text-sm tabular-nums text-white">{item.quantity}</span>
                <button aria-label={`Aumentar quantidade de ${item.name}`} onClick={() => onAdd(item)} className="rounded-md bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"><Plus size={13} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-sm text-slate-400">Total</span>
        <strong className="text-xl text-white">{money(total)}</strong>
      </div>
    </section>
  );
}