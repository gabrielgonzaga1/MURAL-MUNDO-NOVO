type PlanoInfo = {
  nome: string;
  preco: string;
  destaque?: boolean;
  recursos: string[];
};

const planos: PlanoInfo[] = [
  {
    nome: "Gratuito",
    preco: "R$ 0",
    recursos: ["3 anúncios ativos", "2 fotos por anúncio", "30 dias no ar", "Listagem geral"],
  },
  {
    nome: "Loja Básico",
    preco: "R$ 49/mês",
    recursos: ["10 anúncios ativos", "5 fotos por anúncio", "60 dias no ar", "Badge Loja Verificada", "Logo em Parceiros"],
  },
  {
    nome: "Loja Destaque",
    preco: "R$ 99/mês",
    destaque: true,
    recursos: ["Anúncios ilimitados", "10 fotos por anúncio", "90 dias no ar", "Parceiro Oficial", "Topo da categoria 7 dias/mês"],
  },
  {
    nome: "Banner Patrocinado",
    preco: "R$ 150/mês",
    recursos: ["Topo da home", "Rodízio com até 3 marcas", "Link para WhatsApp", "Relatório de cliques"],
  },
];

export function PlanosCard() {
  return (
    <section id="planos" className="bg-[#f7f4ed] py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#f47a20]">Monetização local</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-stone-950 sm:text-4xl">Planos simples para comércio de cidade pequena</h2>
          <p className="mt-3 text-stone-600">Pessoa física anuncia de graça. Lojas pagam para aparecer primeiro e transformar o Mural MS em receita recorrente.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {planos.map((plano) => (
            <div key={plano.nome} className={`rounded-3xl border p-5 ${plano.destaque ? "border-[#145a32] bg-white shadow-xl shadow-emerald-900/10" : "border-stone-200 bg-white/70"}`}>
              <h3 className="text-lg font-bold text-stone-950">{plano.nome}</h3>
              <p className="mt-2 text-2xl font-black text-[#145a32]">{plano.preco}</p>
              <ul className="mt-5 space-y-3 text-sm text-stone-600">
                {plano.recursos.map((recurso) => (
                  <li key={recurso} className="flex gap-2"><span className="text-[#f47a20]">•</span>{recurso}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}