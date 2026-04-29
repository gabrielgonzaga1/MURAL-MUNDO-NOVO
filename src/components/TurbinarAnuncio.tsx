const ADMIN_WHATSAPP = "5567991605718";

const beneficios = [
  {
    titulo: "Topo da categoria",
    descricao: "Seu anúncio aparece em primeiro lugar por 7 dias seguidos",
    emoji: "⬆️",
  },
  {
    titulo: "Até 10x mais visualizações",
    descricao: "Anúncios em destaque vendem muito mais rápido",
    emoji: "👁️",
  },
  {
    titulo: "Ativação rápida via WhatsApp",
    descricao: "Combine o pagamento direto comigo e seu anúncio sobe na hora",
    emoji: "✅",
  },
];

export function TurbinarAnuncio() {
  const mensagem =
    "Olá! Quero turbinar meu anúncio no Mural MS por R$ 19,90 (7 dias em destaque).%0A%0AID ou link do anúncio: ";
  const linkWhatsApp = `https://wa.me/${ADMIN_WHATSAPP}?text=${mensagem}`;

  return (
    <section className="relative overflow-hidden bg-[#0e3d25] py-16 sm:py-20">
      {/* Background decorativo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#F97316] blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#f5c36b] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-white">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F97316]/20 backdrop-blur px-4 py-2 border border-[#F97316]/40">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c36b]">Anúncio impulsionado</span>
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            🚀 Destaque seu anúncio agora
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-emerald-50 sm:text-xl">
            Apareça no topo das buscas por <strong className="text-[#f5c36b]">7 dias</strong> por apenas <strong className="text-[#F97316]">R$ 19,90</strong>
          </p>
        </div>

        {/* Card de Benefícios */}
        <div className="mt-10 rounded-3xl bg-white/5 backdrop-blur border border-white/10 p-6 sm:p-8 shadow-2xl">
          <div className="grid gap-6 sm:grid-cols-3">
            {beneficios.map((b) => (
              <div key={b.titulo} className="flex gap-4 sm:flex-col sm:gap-3 sm:text-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F97316] text-white shadow-lg sm:mx-auto">
                  <span className="text-2xl">{b.emoji}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-white text-base sm:text-lg">{b.titulo}</h3>
                  <p className="mt-1 text-sm text-emerald-100/90 leading-snug">{b.descricao}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-center">
            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#F97316] px-8 py-4 text-base font-black text-white shadow-2xl transition-all hover:-translate-y-0.5 hover:bg-[#ea6610] sm:w-auto sm:text-lg"
            >
              {/* Ícone WhatsApp */}
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.845-1.587-5.921.003-6.556 5.338-11.891 11.893-11.891 3.176.001 6.165 1.234 8.408 3.48s3.473 5.234 3.473 8.409c-.003 6.557-5.338 11.892-11.893 11.892-1.986-.001-3.937-.5-5.712-1.447l-6.369 1.641zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>TURBINAR PELO WHATSAPP — R$ 19,90</span>
            </a>
            <p className="mt-3 text-xs text-emerald-100/80">
              💬 Atendimento direto comigo · Pagamento combinado no Zap · Sem complicação
            </p>
          </div>
        </div>

        {/* Texto auxiliar */}
        <p className="mt-6 text-center text-sm text-emerald-100/70">
          📲 Clique no botão e você será levado direto para o nosso WhatsApp com a mensagem pronta.
        </p>
      </div>
    </section>
  );
}
