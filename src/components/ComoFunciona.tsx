type Props = {
  onCadastrar: () => void;
};

export function ComoFunciona({ onCadastrar }: Props) {
  const passos = [
    {
      numero: "1",
      titulo: "Cadastre-se grátis",
      descricao: "Crie sua conta em menos de 1 minuto. Apenas nome, e-mail, senha e WhatsApp.",
      icone: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      cor: "bg-emerald-100 text-[#145a32]",
    },
    {
      numero: "2",
      titulo: "Publique seu anúncio",
      descricao: "Adicione título, descrição, foto e preço. Seu anúncio é revisado e publicado rapidinho.",
      icone: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      cor: "bg-orange-100 text-[#f47a20]",
    },
    {
      numero: "3",
      titulo: "Receba contatos no WhatsApp",
      descricao: "Quem se interessar fala direto com você no Zap. Sem intermediários, sem complicação.",
      icone: (
        <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.845-1.587-5.921.003-6.556 5.338-11.891 11.893-11.891 3.176.001 6.165 1.234 8.408 3.48s3.473 5.234 3.473 8.409c-.003 6.557-5.338 11.892-11.893 11.892-1.986-.001-3.937-.5-5.712-1.447l-6.369 1.641zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      ),
      cor: "bg-green-100 text-[#25D366]",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#f47a20]">Simples e rápido</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-stone-950 sm:text-4xl">
            Como funciona o Mural MS
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-stone-600">
            Em 3 passos você já está anunciando para toda Mundo Novo.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {passos.map((passo, idx) => (
            <div key={passo.numero} className="relative">
              {/* Linha conectora (apenas desktop) */}
              {idx < passos.length - 1 && (
                <div className="absolute top-12 left-[60%] hidden h-0.5 w-[80%] bg-gradient-to-r from-stone-300 to-transparent md:block" />
              )}

              <div className="relative rounded-3xl border border-stone-200 bg-stone-50/50 p-6 text-center transition hover:border-[#145a32] hover:shadow-lg">
                {/* Número do passo */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#145a32] text-sm font-black text-white shadow-md">
                    {passo.numero}
                  </div>
                </div>

                {/* Ícone */}
                <div className={`mx-auto mt-2 flex h-16 w-16 items-center justify-center rounded-2xl ${passo.cor}`}>
                  {passo.icone}
                </div>

                <h3 className="mt-4 text-xl font-black text-stone-950">{passo.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{passo.descricao}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={onCadastrar}
            className="rounded-full bg-[#f47a20] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e46b17]"
          >
            Quero anunciar agora
          </button>
          <p className="mt-3 text-sm text-stone-500">É grátis e leva menos de 1 minuto</p>
        </div>
      </div>
    </section>
  );
}
