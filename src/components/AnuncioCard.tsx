import type { Anuncio, User } from "../types";

type Props = {
  anuncio: Anuncio;
  anunciante?: User;
  onOpen: (id: string) => void;
};

const categoriaColor: Record<string, string> = {
  Empregos: "bg-emerald-100 text-emerald-900",
  "Imóveis": "bg-sky-100 text-sky-900",
  "Serviços": "bg-lime-100 text-lime-900",
  "Compra e Venda": "bg-stone-100 text-stone-900",
  "Promoções de Lojas": "bg-orange-100 text-orange-900",
  Eventos: "bg-amber-100 text-amber-900",
};

export function AnuncioCard({ anuncio, anunciante, onOpen }: Props) {
  const preco = anuncio.preco?.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const badge = anunciante?.plano === "DESTAQUE" ? "Parceiro Oficial" : anunciante?.plano === "BASICO" ? "Loja Verificada" : null;

  // Mostra foto somente se for URL real (não os placeholders antigos como "loja", "casa" etc.)
  const fotoCapa = anuncio.fotos.find((f) => f.startsWith("http") || f.startsWith("blob:"));

  return (
    <article
      className={`animate-rise border-b border-stone-200 py-5 ${
        anuncio.destacado ? "bg-orange-50/60 px-4 sm:-mx-4" : ""
      }`}
    >
      <button type="button" onClick={() => onOpen(anuncio.id)} className="block w-full text-left">
        <div className="flex items-start gap-4">
          {fotoCapa && (
            <div className="hidden sm:block shrink-0">
              <img
                src={fotoCapa}
                alt={anuncio.titulo}
                className="h-24 w-24 rounded-2xl object-cover border border-stone-200"
                loading="lazy"
              />
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${categoriaColor[anuncio.categoria]}`}>
                {anuncio.categoria}
              </span>
              {badge && <span className="text-xs font-bold uppercase tracking-wide text-[#145a32]">{badge}</span>}
              {anuncio.destacado && <span className="text-xs font-bold uppercase tracking-wide text-[#f47a20]">⭐ Destaque</span>}
            </div>
            <h3 className="text-lg font-bold text-stone-950 sm:text-xl">{anuncio.titulo}</h3>
            <p className="line-clamp-2 text-sm leading-6 text-stone-600">{anuncio.descricao}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-500">
              <span>{anunciante?.nome ?? "Anunciante local"}</span>
              <span>{anuncio.visualizacoes} visualizações</span>
              <span>Expira em {new Date(anuncio.expiraEm).toLocaleDateString("pt-BR")}</span>
            </div>
          </div>

          {preco && <strong className="shrink-0 text-right text-lg text-[#145a32]">{preco}</strong>}
        </div>
      </button>
    </article>
  );
}