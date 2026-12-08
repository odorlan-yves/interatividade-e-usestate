import { useState } from "react";
import { CheckCircle2, CreditCard } from "lucide-react";

export default function Checkout({ disabled, onFinish }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const invalidName = attempted && !name.trim();

  function handleSubmit(event) {
    event.preventDefault();
    setAttempted(true);
    if (!name.trim()) return;
    setSubmitted(true);
    onFinish();
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Parte 3 · Desafio</p>
        <h2 className="mt-1 flex items-center gap-2 text-xl font-bold text-white"><CreditCard size={20} /> Finalizar compra</h2>
        <p className="mt-1 text-sm text-slate-400">Preencha seus dados para concluir o pedido.</p>
      </div>
      {submitted ? (
        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-center">
          <CheckCircle2 className="mx-auto text-emerald-400" size={34} />
          <p className="mt-2 font-bold text-emerald-200">Pedido confirmado, {name.trim()}!</p>
          <p className="mt-1 text-sm text-slate-400">Obrigado pela sua compra.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div>
            <label htmlFor="customer-name" className="mb-1.5 block text-sm font-medium text-slate-300">Nome completo *</label>
            <input id="customer-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Digite seu nome" className={`w-full rounded-lg border bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400 ${invalidName ? "border-rose-500" : "border-white/10"}`} />
            {invalidName && <p className="mt-1 text-xs text-rose-400">O nome é obrigatório. Preencha este campo.</p>}
          </div>
          <div>
            <label htmlFor="customer-email" className="mb-1.5 block text-sm font-medium text-slate-300">E-mail (opcional)</label>
            <input id="customer-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400" />
          </div>
          <button disabled={disabled} className="w-full rounded-lg bg-violet-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40">Confirmar pedido</button>
          {disabled && <p className="text-center text-xs text-slate-500">Adicione pelo menos um produto ao carrinho.</p>}
        </form>
      )}
    </section>
  );
}