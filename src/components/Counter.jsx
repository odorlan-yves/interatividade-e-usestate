import { useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Parte 1 · Exercício guiado</p>
        <h2 className="mt-1 text-xl font-bold text-white">Contador com useState</h2>
        <p className="mt-1 text-sm text-slate-400">Cada clique atualiza o estado e provoca uma nova renderização.</p>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-950 p-3">
        <button aria-label="Diminuir contador" onClick={() => setCount((current) => current - 1)} className="rounded-lg border border-white/10 p-3 text-slate-300 transition hover:bg-slate-800"><Minus size={18} /></button>
        <span className="min-w-12 text-center text-3xl font-black tabular-nums text-white">{count}</span>
        <button aria-label="Aumentar contador" onClick={() => setCount((current) => current + 1)} className="rounded-lg bg-violet-500 p-3 text-white transition hover:bg-violet-400"><Plus size={18} /></button>
        <button aria-label="Zerar contador" onClick={() => setCount(0)} className="ml-1 rounded-lg p-3 text-slate-400 transition hover:bg-slate-800 hover:text-white"><RotateCcw size={17} /></button>
      </div>
    </section>
  );
}