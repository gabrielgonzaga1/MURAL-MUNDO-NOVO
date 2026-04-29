import type { Categoria } from "../types";

type Props = {
  categorias: Categoria[];
  ativa: Categoria | "Todos";
  onChange: (categoria: Categoria | "Todos") => void;
};

export function FiltroCategorias({ categorias, ativa, onChange }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {["Todos", ...categorias].map((categoria) => (
        <button
          key={categoria}
          type="button"
          onClick={() => onChange(categoria as Categoria | "Todos")}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
            ativa === categoria
              ? "border-[#145a32] bg-[#145a32] text-white"
              : "border-stone-200 bg-white text-stone-700 hover:border-[#145a32]"
          }`}
        >
          {categoria}
        </button>
      ))}
    </div>
  );
}