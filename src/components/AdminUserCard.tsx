import { useState } from "react";
import type { Plano, User } from "../types";

type Props = {
  user: User;
  onUpdatePlano: (userId: string, plano: Plano, vencimento?: string) => void;
  onDeleteUser: (userId: string) => void;
};

const planoLabel: Record<Plano, string> = {
  GRATUITO: "Gratuito",
  BASICO: "Loja Básico (R$ 49)",
  DESTAQUE: "Loja Destaque (R$ 99)",
};

const planoStyles: Record<Plano, string> = {
  GRATUITO: "bg-stone-100 text-stone-600",
  BASICO: "bg-amber-100 text-amber-700",
  DESTAQUE: "bg-[#f47a20] text-white",
};

export function AdminUserCard({ user, onUpdatePlano, onDeleteUser }: Props) {
  const [editing, setEditing] = useState(false);
  const [novoPlano, setNovoPlano] = useState<Plano>(user.plano);
  
  const today = new Date().toISOString().slice(0, 10);
  const defaultVencimento = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  })();
  const [vencimento, setVencimento] = useState(user.planoVencimento ?? defaultVencimento);

  function salvar() {
    onUpdatePlano(user.id, novoPlano, novoPlano !== "GRATUITO" ? vencimento : undefined);
    setEditing(false);
  }

  function confirmarDelete() {
    if (confirm(`Tem certeza que deseja excluir o usuário ${user.nome}? Esta ação não pode ser desfeita.`)) {
      onDeleteUser(user.id);
    }
  }

  const isAdmin = user.id === "admin";

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 transition hover:border-stone-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-bold ${user.tipo === "LOJA" ? "bg-[#145a32] text-white" : "bg-stone-200 text-stone-700"}`}>
            {user.nome.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-bold text-stone-950 truncate">{user.nome}</p>
              {isAdmin && (
                <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs font-bold text-purple-700">
                  ADMIN
                </span>
              )}
            </div>
            <p className="text-xs text-stone-500 truncate">{user.email}</p>
            <p className="text-xs text-stone-400 mt-0.5">WhatsApp: {user.whatsapp}</p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1 shrink-0">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${user.tipo === "LOJA" ? "bg-blue-100 text-blue-700" : "bg-stone-100 text-stone-700"}`}>
            {user.tipo === "LOJA" ? "Loja" : "Pessoa"}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${planoStyles[user.plano]}`}>
            {user.plano}
          </span>
        </div>
      </div>

      {user.planoVencimento && !editing && (
        <p className="mt-3 text-xs text-stone-500">
          📅 Plano vence em: <strong>{new Date(user.planoVencimento).toLocaleDateString("pt-BR")}</strong>
        </p>
      )}

      {!editing ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {!isAdmin && (
            <>
              <button
                onClick={() => setEditing(true)}
                className="rounded-full bg-[#145a32] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#0f4727]"
              >
                Alterar plano
              </button>
              <button
                onClick={confirmarDelete}
                className="rounded-full border border-red-200 px-4 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-50"
              >
                Excluir usuário
              </button>
            </>
          )}
          {isAdmin && (
            <p className="text-xs text-stone-400 italic">Conta de administrador (protegida)</p>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3 border-t border-stone-200 pt-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-stone-700">
              Selecionar plano
            </label>
            <div className="grid gap-2 grid-cols-1 sm:grid-cols-3">
              {(Object.keys(planoLabel) as Plano[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setNovoPlano(p)}
                  className={`rounded-xl border-2 px-3 py-2 text-xs font-bold transition ${
                    novoPlano === p
                      ? "border-[#145a32] bg-[#145a32]/10 text-[#145a32]"
                      : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                  }`}
                >
                  {planoLabel[p]}
                </button>
              ))}
            </div>
          </div>

          {novoPlano !== "GRATUITO" && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-stone-700">
                Plano vence em
              </label>
              <input
                type="date"
                value={vencimento}
                min={today}
                onChange={(e) => setVencimento(e.target.value)}
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#145a32]"
              />
            </div>
          )}

          <div className="flex gap-2 justify-end">
            <button
              onClick={() => {
                setEditing(false);
                setNovoPlano(user.plano);
                setVencimento(user.planoVencimento ?? defaultVencimento);
              }}
              className="rounded-full bg-stone-100 px-4 py-1.5 text-xs font-bold text-stone-700 transition hover:bg-stone-200"
            >
              Cancelar
            </button>
            <button
              onClick={salvar}
              className="rounded-full bg-[#145a32] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#0f4727]"
            >
              Salvar alterações
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
