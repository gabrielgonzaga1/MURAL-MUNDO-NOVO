import { useMemo, useState } from "react";
import { AdminUserCard } from "./components/AdminUserCard";
import { BannerRotativo } from "./components/BannerRotativo";
import { CadastroForm } from "./components/CadastroForm";
import { ComoFunciona } from "./components/ComoFunciona";
import { FeedAnuncios } from "./components/FeedAnuncios";
import { FiltroCategorias } from "./components/FiltroCategorias";
import { ForgotPassword } from "./components/ForgotPassword";
import { LoginForm } from "./components/LoginForm";
import { NovoAnuncioForm } from "./components/NovoAnuncioForm";
import { PlanosCard } from "./components/PlanosCard";
import { TurbinarAnuncio } from "./components/TurbinarAnuncio";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { banners, categorias, initialAnuncios, users as initialUsers } from "./data/mockData";
import type { Anuncio, Categoria, User } from "./types";

type View = "home" | "sobre" | "painel" | "admin" | "detalhe" | "login" | "cadastro" | "forgot";

function Hero({ onNavigate, isLoggedIn, totalAnuncios, totalLojas }: { onNavigate: (view: View) => void; isLoggedIn: boolean; totalAnuncios: number; totalLojas: number }) {
  return (
    <section className="relative overflow-hidden">
      {/* Foto de Mundo Novo como background */}
      <div className="absolute inset-0">
        <img
          src="/images/mundo-novo-hero.jpg"
          alt="Monumento de boas-vindas de Mundo Novo, MS"
          className="h-full w-full object-cover"
        />
        {/* Overlay escuro para texto ficar legível */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e3d25]/95 via-[#0e3d25]/85 to-[#0e3d25]/40 sm:bg-gradient-to-r sm:from-[#0e3d25]/95 sm:via-[#0e3d25]/70 sm:to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[80vh] max-w-6xl items-center gap-10 px-4 py-16 text-white">
        <div className="animate-rise space-y-6 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-2 border border-white/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c36b]">Mural MS · Mundo Novo</p>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl drop-shadow-lg">
              O mural digital da nossa cidade
            </h1>
            <p className="max-w-xl text-lg leading-8 text-emerald-50 drop-shadow">
              Tudo que acontece em Mundo Novo, em um só lugar. Classificados, vagas, serviços, imóveis e promoções locais direto no celular.
            </p>
          </div>

          {/* Contador ao vivo */}
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3 border border-white/20">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f47a20]"></span>
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100">Ao vivo</p>
              </div>
              <p className="mt-1 text-2xl font-black text-white">
                {totalAnuncios} <span className="text-sm font-semibold text-emerald-100">anúncios ativos</span>
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3 border border-white/20">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100">Comércios</p>
              <p className="mt-1 text-2xl font-black text-white">
                {totalLojas} <span className="text-sm font-semibold text-emerald-100">lojas locais</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate(isLoggedIn ? "painel" : "cadastro")}
              className="rounded-full bg-[#f47a20] px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e46b17]"
            >
              Anunciar grátis
            </button>
            <a href="#feed" className="rounded-full border-2 border-white/40 backdrop-blur bg-white/5 px-6 py-3 text-center font-bold text-white transition hover:bg-white/15">
              Ver anúncios da cidade
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Parceiros({ users }: { users: User[] }) {
  // Filtra: LOJAS pagantes, exclui admin, e exige descrição da loja preenchida
  const parceiros = users.filter(
    (user) => user.tipo === "LOJA" && user.plano !== "GRATUITO" && user.id !== "admin" && user.descricaoLoja
  );

  return (
    <section className="py-14 bg-stone-50">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-semibold uppercase tracking-[0.2em] text-[#f47a20]">Comércio local</p>
        <h2 className="mt-2 text-3xl font-black text-stone-950">Lojas Parceiras de Mundo Novo</h2>
        <p className="mt-2 max-w-2xl text-stone-600">Comércios que ajudam o mural da cidade a se manter ativo e aparecem com mais destaque para moradores.</p>

        {parceiros.length > 0 ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {parceiros.map((loja) => (
              <div key={loja.id} className="flex gap-4 rounded-3xl border border-stone-200 bg-white p-5 transition hover:border-[#145a32] hover:shadow-md">
                <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-black text-white ${loja.plano === "DESTAQUE" ? "bg-gradient-to-br from-[#f47a20] to-[#e46b17]" : "bg-[#145a32]"}`}>
                  {loja.logoUrl ?? loja.nome.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#f47a20]">
                    {loja.plano === "DESTAQUE" ? "⭐ Parceiro Oficial" : "✓ Loja Verificada"}
                  </p>
                  <h3 className="text-xl font-black text-stone-950 truncate">{loja.nome}</h3>
                  <p className="mt-1 text-sm leading-6 text-stone-600 line-clamp-2">{loja.descricaoLoja}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border-2 border-dashed border-stone-300 bg-white p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
              <svg className="h-8 w-8 text-[#f47a20]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-bold text-stone-950">Seu comércio pode estar aqui!</h3>
            <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
              Conheça nossos planos para lojas e apareça em destaque para todos os moradores de Mundo Novo.
            </p>
            <a
              href="#planos"
              className="mt-4 inline-flex rounded-full bg-[#145a32] px-6 py-2 text-sm font-bold text-white transition hover:bg-[#0f4727]"
            >
              Ver planos
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function Home({ anuncios, users, onOpen, onNavigate, isLoggedIn }: { anuncios: Anuncio[]; users: User[]; onOpen: (id: string) => void; onNavigate: (view: View) => void; isLoggedIn: boolean }) {
  const [categoria, setCategoria] = useState<Categoria | "Todos">("Todos");
  const [busca, setBusca] = useState("");

  const ativos = anuncios.filter((a) => a.status === "ATIVO").length;
  const totalLojas = users.filter((u) => u.tipo === "LOJA" && u.id !== "admin").length;

  const filtrados = useMemo(() => anuncios.filter((anuncio) => {
    const texto = `${anuncio.titulo} ${anuncio.descricao}`.toLowerCase();
    return anuncio.status === "ATIVO" && (categoria === "Todos" || anuncio.categoria === categoria) && texto.includes(busca.toLowerCase());
  }), [anuncios, busca, categoria]);

  return (
    <>
      <Hero onNavigate={onNavigate} isLoggedIn={isLoggedIn} totalAnuncios={ativos} totalLojas={totalLojas} />
      <ComoFunciona onCadastrar={() => onNavigate(isLoggedIn ? "painel" : "cadastro")} />
      <section id="feed" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-[#f47a20]">Feed público</p>
            <h2 className="mt-2 text-3xl font-black text-stone-950">Anúncios recentes em Mundo Novo</h2>
          </div>
          <input value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Buscar vaga, aluguel, serviço..." className="w-full rounded-full border border-stone-200 bg-white px-5 py-3 outline-none focus:border-[#145a32] md:max-w-sm" />
        </div>
        <div className="mt-6"><FiltroCategorias categorias={categorias} ativa={categoria} onChange={setCategoria} /></div>
        <FeedAnuncios anuncios={filtrados} users={users} onOpen={onOpen} />
      </section>
      <Parceiros users={users} />
      <PlanosCard />
      <div id="turbinar">
        <TurbinarAnuncio />
      </div>
    </>
  );
}

import type { Comentario } from "./types";

function DetalheAnuncio({
  anuncio,
  user,
  onBack,
  comentarios,
  onAddComentario,
  currentUser,
}: {
  anuncio?: Anuncio;
  user?: User;
  onBack: () => void;
  comentarios: Comentario[];
  onAddComentario: (anuncioId: string, nome: string, texto: string) => void;
  currentUser: User | null;
}) {
  const [novoComentario, setNovoComentario] = useState("");
  const [nomeConvidado, setNomeConvidado] = useState("");
  const [erro, setErro] = useState("");

  if (!anuncio) return <main className="mx-auto max-w-3xl px-4 py-20">Anúncio não encontrado.</main>;
  
  const preco = anuncio.preco?.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const comentariosDoAnuncio = comentarios.filter((c) => c.anuncioId === anuncio.id);

  function handleSubmitComentario(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    if (!novoComentario.trim()) {
      setErro("Digite um comentário");
      return;
    }

    const nomeAutor = currentUser ? currentUser.nome : nomeConvidado.trim();
    if (!nomeAutor) {
      setErro("Digite seu nome para comentar");
      return;
    }

    if (!anuncio) return;
    onAddComentario(anuncio.id, nomeAutor, novoComentario.trim());
    setNovoComentario("");
    if (!currentUser) setNomeConvidado("");
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <button onClick={onBack} className="font-bold text-[#145a32] flex items-center gap-2 hover:underline">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Voltar ao feed
      </button>
      
      <div className="mt-6 grid gap-8 md:grid-cols-[0.9fr_1.1fr] border-b border-stone-200 pb-10">
        {(() => {
          const fotosReais = anuncio.fotos.filter((f) => f.startsWith("http") || f.startsWith("blob:"));
          if (fotosReais.length > 0) {
            return (
              <div className="space-y-2">
                <div className="aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden border border-stone-200 bg-stone-100 shadow-md">
                  <img src={fotosReais[0]} alt={anuncio.titulo} className="h-full w-full object-cover" />
                </div>
                {fotosReais.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {fotosReais.slice(1, 5).map((url, idx) => (
                      <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
                        <img src={url} alt={`Foto ${idx + 2}`} className="h-full w-full object-cover" loading="lazy" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          }
          return (
            <div className="min-h-72 rounded-3xl bg-gradient-to-br from-[#145a32] to-[#0e3d25] p-8 text-white flex flex-col justify-between shadow-md">
              <div>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wide">
                  {anuncio.categoria}
                </span>
                <div className="mt-14 text-5xl font-black">Mural MS</div>
                <p className="mt-3 text-emerald-100 text-sm">Anúncio sem foto enviada</p>
              </div>
              <div className="text-xs text-white/50">Mundo Novo, MS</div>
            </div>
          );
        })()}
        
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-stone-950 sm:text-4xl">{anuncio.titulo}</h1>
            {preco && <p className="mt-4 text-3xl font-black text-[#145a32]">{preco}</p>}
            <p className="mt-5 leading-relaxed text-stone-700 whitespace-pre-line">{anuncio.descricao}</p>
            
            <div className="mt-6 rounded-2xl bg-stone-100 p-4 space-y-2 text-sm text-stone-600 border border-stone-200">
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Anunciante:</span> {user?.nome ?? "Anunciante local"}
                {user?.plano === "DESTAQUE" && <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-700">Parceiro Oficial</span>}
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Visualizações:</span> {anuncio.visualizacoes}
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Válido até:</span> {new Date(anuncio.expiraEm).toLocaleDateString("pt-BR")}
              </p>
            </div>
          </div>
          
          <div className="mt-8 space-y-3">
            <a
              href={`https://wa.me/${anuncio.whatsappContato}?text=Olá!%20Vi%20seu%20anúncio%20"${encodeURIComponent(anuncio.titulo)}"%20no%20Mural%20MS.`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1ea855] text-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.845-1.587-5.921.003-6.556 5.338-11.891 11.893-11.891 3.176.001 6.165 1.234 8.408 3.48s3.473 5.234 3.473 8.409c-.003 6.557-5.338 11.892-11.893 11.892-1.986-.001-3.937-.5-5.712-1.447l-6.369 1.641zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              Chamar no WhatsApp
            </a>

            <button
              onClick={() => {
                const texto = `Confira esse anúncio no Mural MS: ${anuncio.titulo} - ${window.location.href}`;
                if (navigator.share) {
                  navigator.share({ title: anuncio.titulo, text: texto, url: window.location.href }).catch(() => {});
                } else {
                  window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, "_blank");
                }
              }}
              className="w-full flex items-center justify-center gap-2 rounded-full border-2 border-[#145a32] px-6 py-3 font-bold text-[#145a32] transition hover:bg-[#145a32] hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Compartilhar anúncio
            </button>
          </div>
        </div>
      </div>

      {/* Seção de Comentários */}
      <section className="mt-10">
        <h2 className="text-2xl font-black text-stone-950 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#145a32]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Comentários e Dúvidas ({comentariosDoAnuncio.length})
        </h2>
        
        <p className="mt-2 text-sm text-stone-600">
          Deixe sua dúvida, sugestão ou elogio sobre este anúncio. Lembre-se de manter o respeito.
        </p>

        {/* Formulário de Comentário */}
        <form onSubmit={handleSubmitComentario} className="mt-6 rounded-3xl bg-white border border-stone-200 p-4 sm:p-6 shadow-sm">
          {erro && (
            <div className="mb-4 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-700 border border-red-200">
              {erro}
            </div>
          )}

          <div className="space-y-4">
            {!currentUser && (
              <div>
                <label htmlFor="nomeConvidado" className="mb-2 block text-sm font-semibold text-stone-700">
                  Seu nome (como visitante)
                </label>
                <input
                  id="nomeConvidado"
                  type="text"
                  value={nomeConvidado}
                  onChange={(e) => setNomeConvidado(e.target.value)}
                  placeholder="Ex: Maria Souza"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-950 outline-none transition focus:border-[#145a32] focus:bg-white"
                />
              </div>
            )}
            
            <div>
              <label htmlFor="textoComentario" className="mb-2 block text-sm font-semibold text-stone-700">
                {currentUser ? `Comentar como ${currentUser.nome.split(" ")[0]}` : "Seu comentário"}
              </label>
              <textarea
                id="textoComentario"
                value={novoComentario}
                onChange={(e) => setNovoComentario(e.target.value)}
                placeholder="Pergunte sobre entrega, estado do produto, horário de atendimento..."
                rows={3}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-950 outline-none transition focus:border-[#145a32] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="rounded-full bg-[#145a32] px-6 py-2.5 font-bold text-white text-sm shadow transition hover:bg-[#0f4727] flex items-center gap-2"
            >
              Publicar comentário
            </button>
          </div>
        </form>

        {/* Lista de Comentários */}
        <div className="mt-6 space-y-4">
          {comentariosDoAnuncio.length === 0 ? (
            <p className="text-center py-10 text-stone-500 rounded-3xl border border-dashed border-stone-300 bg-stone-50/50">
              Ninguém comentou ainda. Seja o primeiro a comentar!
            </p>
          ) : (
            comentariosDoAnuncio.map((c) => (
              <div key={c.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm flex gap-3 animate-rise">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#145a32]/10 text-[#145a32] font-bold">
                  {c.nome.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-stone-900 text-sm">{c.nome}</span>
                    <span className="text-xs text-stone-400">{new Date(c.criadoEm).toLocaleDateString("pt-BR")}</span>
                  </div>
                  <p className="mt-1 text-sm text-stone-700 leading-relaxed break-words">{c.texto}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

function PainelAnunciante({ anuncios, user, onCreate, onDelete }: { anuncios: Anuncio[]; user: User; onCreate: (anuncio: Anuncio) => void; onDelete: (id: string) => void }) {
  const meus = anuncios.filter((anuncio) => anuncio.userId === user.id);
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-3xl bg-[#145a32] p-6 text-white">
          <p className="font-bold uppercase tracking-[0.2em] text-[#f5c36b]">Área do anunciante</p>
          <h1 className="mt-3 text-3xl font-black">Olá, {user.nome}</h1>
          <div className="mt-8 space-y-3 text-emerald-50">
            <p>Plano ativo: <strong>{user.plano}</strong></p>
            <p>Vencimento: {user.planoVencimento ? new Date(user.planoVencimento).toLocaleDateString("pt-BR") : "sem vencimento"}</p>
            <p>Anúncios publicados: {meus.length}</p>
          </div>
        </aside>
        <NovoAnuncioForm userId={user.id} plano={user.plano} onCreate={onCreate} />
      </div>
      <section className="mt-10">
        <h2 className="text-2xl font-black text-stone-950">Meus anúncios</h2>
        <div className="mt-4 divide-y divide-stone-200 rounded-3xl border border-stone-200 bg-white">
          {meus.map((anuncio) => (
            <div key={anuncio.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div><p className="font-bold text-stone-950">{anuncio.titulo}</p><p className="text-sm text-stone-500">{anuncio.status} | {anuncio.visualizacoes} visualizações</p></div>
              <button onClick={() => onDelete(anuncio.id)} className="rounded-full border border-red-200 px-4 py-2 text-sm font-bold text-red-700">Excluir</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function AdminPanel({
  anuncios,
  users,
  onStatus,
  onDeleteAnuncio,
  onUpdatePlano,
  onDeleteUser,
  impulsionamentos,
  onConfirmarImpulsionamento,
  onRecusarImpulsionamento,
}: {
  anuncios: Anuncio[];
  users: User[];
  onStatus: (id: string, status: Anuncio["status"]) => void;
  onDeleteAnuncio: (id: string) => void;
  onUpdatePlano: (userId: string, plano: import("./types").Plano, vencimento?: string) => void;
  onDeleteUser: (userId: string) => void;
  impulsionamentos: import("./types").Impulsionamento[];
  onConfirmarImpulsionamento: (id: string) => void;
  onRecusarImpulsionamento: (id: string) => void;
}) {
  const [tabAtiva, setTabAtiva] = useState<"moderacao" | "usuarios" | "turbinadas" | "banners">("moderacao");
  const [filtroUsuarios, setFiltroUsuarios] = useState<"TODOS" | "PESSOA" | "LOJA">("TODOS");
  const [buscaUser, setBuscaUser] = useState("");

  const pendentes = anuncios.filter((a) => a.status === "PENDENTE").length;
  const lojasPagas = users.filter((u) => u.tipo === "LOJA" && u.plano !== "GRATUITO" && u.id !== "admin").length;
  const receita = users.reduce((sum, u) => sum + (u.plano === "BASICO" ? 49 : u.plano === "DESTAQUE" && u.id !== "admin" ? 99 : 0), 0);

  const metricas = [
    ["Anúncios", anuncios.length],
    ["Pendentes", pendentes],
    ["Ativos", anuncios.filter((a) => a.status === "ATIVO").length],
    ["Usuários", users.length - 1], // exclui admin
    ["Lojas pagas", lojasPagas],
    [`R$ ${receita}`, "Receita/mês"],
  ];

  const usuariosFiltrados = users.filter((user) => {
    if (filtroUsuarios !== "TODOS" && user.tipo !== filtroUsuarios) return false;
    if (buscaUser && !user.nome.toLowerCase().includes(buscaUser.toLowerCase()) && !user.email.toLowerCase().includes(buscaUser.toLowerCase())) return false;
    return true;
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
      {/* Header Admin */}
      <div className="rounded-3xl bg-gradient-to-br from-[#145a32] to-[#0e3d25] p-6 text-white sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f5c36b]">Painel privado do administrador</p>
        <h1 className="mt-2 text-2xl font-black sm:text-4xl">Olá, Administrador</h1>
        <p className="mt-2 text-emerald-50">Aqui você gerencia todo o Mural MS</p>
      </div>

      {/* Métricas */}
      <div className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {metricas.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-xs text-stone-500 font-semibold">{label}</p>
            <p className="mt-1 text-xl font-black text-[#145a32] sm:text-2xl">{value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2 border-b border-stone-200">
        {([
          { id: "moderacao", label: "Moderação", count: pendentes },
          { id: "usuarios", label: "Usuários", count: users.length - 1 },
          { id: "turbinadas", label: "Turbinadas", count: impulsionamentos.filter((i) => i.status === "AGUARDANDO_PAGAMENTO").length },
          { id: "banners", label: "Banners", count: 0 },
        ] as const).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setTabAtiva(tab.id)}
            className={`shrink-0 rounded-t-xl px-4 py-2.5 text-sm font-bold transition flex items-center gap-2 ${
              tabAtiva === tab.id
                ? "bg-[#145a32] text-white"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className={`rounded-full px-2 py-0.5 text-xs ${tabAtiva === tab.id ? "bg-white text-[#145a32]" : "bg-stone-200 text-stone-700"}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab: Moderação */}
      {tabAtiva === "moderacao" && (
        <section className="mt-6 rounded-3xl border border-stone-200 bg-white p-4 sm:p-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-xl font-black text-stone-950 sm:text-2xl">Moderação de anúncios</h2>
            {pendentes > 0 && (
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                ⚠️ {pendentes} aguardando aprovação
              </span>
            )}
          </div>
          <div className="mt-4 divide-y divide-stone-200">
            {anuncios.length === 0 ? (
              <p className="py-10 text-center text-stone-500">Nenhum anúncio publicado ainda.</p>
            ) : (
              anuncios.map((anuncio) => {
                const autor = users.find((u) => u.id === anuncio.userId);
                return (
                  <div key={anuncio.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-bold text-stone-950">{anuncio.titulo}</p>
                      <p className="text-sm text-stone-500">
                        {anuncio.categoria} | {autor?.nome ?? "Desconhecido"} |{" "}
                        <span
                          className={`font-semibold ${
                            anuncio.status === "PENDENTE"
                              ? "text-orange-600"
                              : anuncio.status === "ATIVO"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {anuncio.status}
                        </span>
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-2 flex-wrap">
                      {anuncio.status !== "ATIVO" && (
                        <button
                          onClick={() => onStatus(anuncio.id, "ATIVO")}
                          className="rounded-full bg-[#145a32] px-4 py-2 text-xs font-bold text-white sm:text-sm"
                        >
                          ✓ Aprovar
                        </button>
                      )}
                      {anuncio.status !== "REPROVADO" && (
                        <button
                          onClick={() => onStatus(anuncio.id, "REPROVADO")}
                          className="rounded-full bg-stone-100 px-4 py-2 text-xs font-bold text-stone-700 sm:text-sm"
                        >
                          Reprovar
                        </button>
                      )}
                      <button
                        onClick={() => {
                          if (confirm(`Excluir o anúncio "${anuncio.titulo}"? Esta ação é permanente.`)) {
                            onDeleteAnuncio(anuncio.id);
                          }
                        }}
                        className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-700 transition hover:bg-red-50 sm:text-sm"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* Tab: Usuários */}
      {tabAtiva === "usuarios" && (
        <section className="mt-6 rounded-3xl border border-stone-200 bg-white p-4 sm:p-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-xl font-black text-stone-950 sm:text-2xl">Gerenciar usuários e planos</h2>
          </div>

          {/* Filtros */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={buscaUser}
              onChange={(e) => setBuscaUser(e.target.value)}
              placeholder="Buscar por nome ou e-mail..."
              className="flex-1 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm outline-none focus:border-[#145a32] focus:bg-white"
            />
            <div className="flex gap-2">
              {(["TODOS", "PESSOA", "LOJA"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFiltroUsuarios(f)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    filtroUsuarios === f
                      ? "bg-[#145a32] text-white"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {f === "TODOS" ? "Todos" : f === "PESSOA" ? "Pessoas" : "Lojas"}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de usuários */}
          <div className="mt-5 space-y-3">
            {usuariosFiltrados.length === 0 ? (
              <p className="py-10 text-center text-stone-500">Nenhum usuário encontrado.</p>
            ) : (
              usuariosFiltrados.map((user) => (
                <AdminUserCard
                  key={user.id}
                  user={user}
                  onUpdatePlano={onUpdatePlano}
                  onDeleteUser={onDeleteUser}
                />
              ))
            )}
          </div>

          {/* Resumo */}
          <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
            <p className="text-sm font-bold text-emerald-900">💰 Resumo de receita estimada/mês</p>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
              <p className="text-emerald-800">
                Lojas Básicas: <strong>{users.filter((u) => u.plano === "BASICO" && u.id !== "admin").length}</strong>
              </p>
              <p className="text-emerald-800">
                Lojas Destaque: <strong>{users.filter((u) => u.plano === "DESTAQUE" && u.id !== "admin").length}</strong>
              </p>
              <p className="text-emerald-900 font-black">
                Total: <strong>R$ {receita}/mês</strong>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Tab: Banners */}
      {/* Tab: Turbinadas (Impulsionamentos) */}
      {tabAtiva === "turbinadas" && (
        <section className="mt-6 rounded-3xl border border-stone-200 bg-white p-4 sm:p-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-xl font-black text-stone-950 sm:text-2xl">🚀 Anúncios turbinados</h2>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
              R$ {impulsionamentos.filter(i => i.status === "CONFIRMADO").length * 19.90} já recebido
            </span>
          </div>
          <p className="mt-2 text-sm text-stone-600">
            Pedidos de impulsionamento de anúncios (R$ 19,90 por 7 dias). Confirme após verificar o PIX recebido.
          </p>

          <div className="mt-5 space-y-3">
            {impulsionamentos.length === 0 ? (
              <p className="py-10 text-center text-stone-500">Nenhum pedido de turbinada ainda.</p>
            ) : (
              impulsionamentos.map((imp) => {
                const anuncioAlvo = anuncios.find((a) =>
                  a.id === imp.linkOuIdAnuncio.trim() ||
                  imp.linkOuIdAnuncio.includes(a.id)
                );
                return (
                  <div
                    key={imp.id}
                    className={`rounded-2xl border p-4 transition ${
                      imp.status === "AGUARDANDO_PAGAMENTO"
                        ? "border-orange-300 bg-orange-50/50"
                        : imp.status === "CONFIRMADO"
                        ? "border-green-300 bg-green-50/50"
                        : "border-red-200 bg-red-50/30"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                            imp.status === "AGUARDANDO_PAGAMENTO"
                              ? "bg-orange-200 text-orange-900"
                              : imp.status === "CONFIRMADO"
                              ? "bg-green-200 text-green-900"
                              : "bg-red-200 text-red-900"
                          }`}>
                            {imp.status === "AGUARDANDO_PAGAMENTO" ? "⏳ Aguardando" : imp.status === "CONFIRMADO" ? "✅ Confirmado" : "❌ Recusado"}
                          </span>
                          <span className="text-xs font-bold text-[#F97316]">R$ {imp.valor.toFixed(2)}</span>
                        </div>

                        <p className="mt-2 text-sm font-bold text-stone-950">
                          {anuncioAlvo ? anuncioAlvo.titulo : "Anúncio não encontrado"}
                        </p>
                        <p className="text-xs text-stone-500 break-all">
                          ID/Link informado: <code className="bg-white px-1.5 py-0.5 rounded">{imp.linkOuIdAnuncio}</code>
                        </p>
                        <p className="mt-1 text-xs text-stone-400">
                          Solicitado em: {new Date(imp.solicitadoEm).toLocaleDateString("pt-BR")}
                          {imp.expiraEm && ` · Em destaque até: ${new Date(imp.expiraEm).toLocaleDateString("pt-BR")}`}
                        </p>
                      </div>
                    </div>

                    {imp.status === "AGUARDANDO_PAGAMENTO" && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {anuncioAlvo ? (
                          <button
                            onClick={() => onConfirmarImpulsionamento(imp.id)}
                            className="rounded-full bg-[#145a32] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0f4727]"
                          >
                            ✓ Confirmar PIX e ativar destaque
                          </button>
                        ) : (
                          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-500">
                            ID não encontrado · Verifique manualmente
                          </span>
                        )}
                        <button
                          onClick={() => {
                            if (confirm("Recusar esse pedido de impulsionamento?")) {
                              onRecusarImpulsionamento(imp.id);
                            }
                          }}
                          className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-700 transition hover:bg-red-50"
                        >
                          Recusar
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-6 rounded-2xl bg-orange-50 border border-orange-200 p-4">
            <p className="text-xs font-bold text-orange-900">💡 Como funciona</p>
            <p className="mt-1 text-xs text-orange-800">
              O usuário paga R$ 19,90 via PIX. Você confere o pagamento na sua conta bancária e clica em "Confirmar PIX". O anúncio recebe a badge "Destaque" e sobe ao topo da categoria por 7 dias automaticamente.
            </p>
          </div>
        </section>
      )}

      {tabAtiva === "banners" && (
        <section className="mt-6 rounded-3xl border border-stone-200 bg-white p-4 sm:p-6">
          <h2 className="text-xl font-black text-stone-950 sm:text-2xl">Banners patrocinados</h2>
          <p className="mt-2 text-sm text-stone-600">
            Espaço para gerenciar banners rotativos no topo da página. Atualmente está exibindo o banner da <strong>D'Meninas Modas</strong>.
          </p>

          <div className="mt-4 rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#f47a20]">Banner ativo</p>
                <p className="mt-1 font-bold text-stone-950">D'Meninas Modas</p>
                <p className="text-xs text-stone-500">D'Meninas Modas · 147 cliques registrados</p>
              </div>
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">Ativo</span>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-stone-300 p-6 text-center text-sm text-stone-500">
            CRUD completo de banners (upload, novo, editar, remover) será implementado no backend final via /api/banners.
          </div>
        </section>
      )}
    </main>
  );
}



function Sobre() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <p className="font-semibold uppercase tracking-[0.2em] text-[#f47a20]">Quem somos</p>
      <h1 className="mt-3 text-4xl font-black text-stone-950">O mural de recados digital de Mundo Novo</h1>
      <p className="mt-6 text-lg leading-8 text-stone-700">O Mural MS nasceu para concentrar oportunidades locais em um canal simples: vender um item usado, encontrar emprego, divulgar serviços, anunciar imóveis e mostrar promoções de lojas da cidade.</p>
      <p className="mt-4 text-lg leading-8 text-stone-700">A proposta é ser leve, focado em dispositivos móveis (mobile-first) e acessível para moradores, enquanto empresas locais ganham planos de visibilidade com custo previsível.</p>
    </main>
  );
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [anuncios, setAnuncios] = useState<Anuncio[]>(initialAnuncios);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [impulsionamentos, setImpulsionamentos] = useState<import("./types").Impulsionamento[]>([
    {
      id: "imp_demo1",
      linkOuIdAnuncio: "a3",
      valor: 19.90,
      status: "AGUARDANDO_PAGAMENTO",
      solicitadoEm: "2026-01-18",
    },
  ]);
  const [comentarios, setComentarios] = useState<Comentario[]>([
    {
      id: "c1",
      anuncioId: "a1",
      nome: "Marcos Oliveira",
      texto: "Excelente oportunidade! Mandei meu currículo pelo WhatsApp, sou daqui do Centro.",
      criadoEm: "2026-01-16",
    },
    {
      id: "c2",
      anuncioId: "a2",
      nome: "Sandra Regina",
      texto: "Essa picanha está com um preço ótimo, vou buscar o kit amanhã de manhã!",
      criadoEm: "2026-01-17",
    },
    {
      id: "c3",
      anuncioId: "a2",
      nome: "Roberto Silva",
      texto: "Vocês fazem entrega ali perto da Praça Central? Atenciosamente.",
      criadoEm: "2026-01-18",
    }
  ]);

  function handleAddComentario(anuncioId: string, nome: string, texto: string) {
    const novo: Comentario = {
      id: `c${Date.now()}`,
      anuncioId,
      nome,
      texto,
      criadoEm: new Date().toISOString().slice(0, 10),
    };
    setComentarios((prev) => [novo, ...prev]);
  }

  function openAnuncio(id: string) {
    setAnuncios((items) => items.map((item) => item.id === id ? { ...item, visualizacoes: item.visualizacoes + 1 } : item));
    setSelectedId(id);
    setView("detalhe");
    setMenuOpen(false);
  }

  function handleLogin(email: string, senha: string): string | null {
    const user = users.find((u) => u.email === email && u.senha === senha);
    if (!user) {
      return "E-mail ou senha incorretos";
    }
    setCurrentUser(user);
    setView("home");
    setMenuOpen(false);
    return null;
  }

  function handleCadastro(dados: {
    nome: string;
    email: string;
    senha: string;
    whatsapp: string;
    tipo: "PESSOA" | "LOJA";
    descricaoLoja?: string;
  }): string | null {
    if (users.find((u) => u.email === dados.email)) {
      return "Este e-mail já está cadastrado";
    }

    const newUser: User = {
      id: `u${Date.now()}`,
      nome: dados.nome,
      email: dados.email,
      senha: dados.senha,
      whatsapp: dados.whatsapp,
      tipo: dados.tipo,
      plano: "GRATUITO",
      descricaoLoja: dados.descricaoLoja,
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setView("home");
    setMenuOpen(false);
    return null;
  }

  function handleLogout() {
    setCurrentUser(null);
    setView("home");
    setMenuOpen(false);
  }

  function handleUpdatePlano(userId: string, plano: import("./types").Plano, vencimento?: string) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, plano, planoVencimento: plano !== "GRATUITO" ? vencimento : undefined }
          : u
      )
    );
  }

  function handleDeleteUser(userId: string) {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setAnuncios((prev) => prev.filter((a) => a.userId !== userId));
  }

  function handleDeleteAnuncio(id: string) {
    setAnuncios((prev) => prev.filter((a) => a.id !== id));
  }

  function handleConfirmarImpulsionamento(impulsionamentoId: string) {
    const imp = impulsionamentos.find((i) => i.id === impulsionamentoId);
    if (!imp) return;

    // Tenta extrair ID do anúncio do link/ID informado
    const possibleId = imp.linkOuIdAnuncio.trim().split("/").pop()?.split("?")[0]?.trim() ?? imp.linkOuIdAnuncio.trim();

    // Marca anúncio como destacado por 7 dias
    const expira = new Date();
    expira.setDate(expira.getDate() + 7);
    const expiraStr = expira.toISOString().slice(0, 10);

    setAnuncios((prev) =>
      prev.map((a) => (a.id === possibleId ? { ...a, destacado: true } : a))
    );

    setImpulsionamentos((prev) =>
      prev.map((i) =>
        i.id === impulsionamentoId
          ? {
              ...i,
              status: "CONFIRMADO",
              ativadoEm: new Date().toISOString().slice(0, 10),
              expiraEm: expiraStr,
            }
          : i
      )
    );
  }

  function handleRecusarImpulsionamento(impulsionamentoId: string) {
    setImpulsionamentos((prev) =>
      prev.map((i) => (i.id === impulsionamentoId ? { ...i, status: "RECUSADO" } : i))
    );
  }

  const selected = anuncios.find((anuncio) => anuncio.id === selectedId);

  // Verificar se usuario e admin
  const isAdmin = currentUser?.id === "admin";

  // Funcao para navegacao protegida
  function navigateTo(view: View) {
    setView(view);
    setMenuOpen(false);
  }

  function navigateToPainel() {
    if (!currentUser) {
      setView("login");
    } else {
      setView("painel");
    }
    setMenuOpen(false);
  }

  function navigateToAdmin() {
    if (!currentUser || !isAdmin) {
      setView("login");
    } else {
      setView("admin");
    }
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#fbfaf6] text-stone-900">
      <BannerRotativo banners={banners} />
      <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#fbfaf6]/90 backdrop-blur">
        <nav className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <button onClick={() => navigateTo("home")} className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#145a32]">
                <span className="text-lg font-black text-white">M</span>
              </div>
              <span className="text-xl font-black text-[#145a32]">Mural MS</span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-4 md:flex">
              <button onClick={() => navigateTo("home")} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "home" ? "text-[#145a32]" : "text-stone-700"}`}>
                Anúncios
              </button>
              <button onClick={() => navigateTo("sobre")} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "sobre" ? "text-[#145a32]" : "text-stone-700"}`}>
                Quem somos
              </button>
              <button
                onClick={() => {
                  navigateTo("home");
                  setTimeout(() => document.getElementById("turbinar")?.scrollIntoView({ behavior: "smooth" }), 100);
                }}
                className="text-sm font-black text-[#F97316] transition hover:text-[#ea6610]"
              >
                🚀 Turbinar
              </button>

              {currentUser ? (
                <>
                  <div className="h-6 w-px bg-stone-200"></div>
                  <button onClick={navigateToPainel} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "painel" ? "text-[#145a32]" : "text-stone-700"}`}>
                    Meu Painel
                  </button>
                  {isAdmin && (
                    <button onClick={navigateToAdmin} className={`text-sm font-bold transition hover:text-[#145a32] ${view === "admin" ? "text-[#145a32]" : "text-stone-700"}`}>
                      Admin
                    </button>
                  )}
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-stone-600">Olá, {currentUser.nome.split(" ")[0]}</span>
                    <button onClick={handleLogout} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-stone-700 transition hover:border-red-200 hover:text-red-600">
                      Sair
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="h-6 w-px bg-stone-200"></div>
                  <button onClick={() => navigateTo("login")} className="rounded-full border border-[#145a32] px-5 py-2 text-sm font-bold text-[#145a32] transition hover:bg-[#145a32] hover:text-white">
                    Entrar
                  </button>
                  <button onClick={() => navigateTo("cadastro")} className="rounded-full bg-[#f47a20] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#e46b17]">
                    Cadastre-se
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-700 transition hover:bg-stone-100 md:hidden"
            >
              {menuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="border-t border-stone-200 py-4 md:hidden">
              <div className="space-y-1">
                <button onClick={() => navigateTo("home")} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-stone-700 transition hover:bg-stone-100">
                  Anúncios
                </button>
                <button onClick={() => navigateTo("sobre")} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-stone-700 transition hover:bg-stone-100">
                  Quem somos
                </button>
                <button
                  onClick={() => {
                    navigateTo("home");
                    setTimeout(() => document.getElementById("turbinar")?.scrollIntoView({ behavior: "smooth" }), 150);
                  }}
                  className="block w-full rounded-xl px-4 py-3 text-left text-sm font-black text-[#F97316] transition hover:bg-orange-50"
                >
                  🚀 Turbinar anúncio
                </button>

                {currentUser ? (
                  <>
                    <div className="my-3 border-t border-stone-200"></div>
                    <div className="px-4 py-2 text-sm font-semibold text-stone-500">
                      Logado como {currentUser.nome}
                    </div>
                    <button onClick={navigateToPainel} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-stone-700 transition hover:bg-stone-100">
                      Meu Painel
                    </button>
                    {isAdmin && (
                      <button onClick={navigateToAdmin} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-[#f47a20] transition hover:bg-orange-50">
                        Painel Admin
                      </button>
                    )}
                    <button onClick={handleLogout} className="block w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-red-600 transition hover:bg-red-50">
                      Sair da conta
                    </button>
                  </>
                ) : (
                  <>
                    <div className="my-3 border-t border-stone-200"></div>
                    <button onClick={() => navigateTo("login")} className="block w-full rounded-xl border border-[#145a32] px-4 py-3 text-center text-sm font-bold text-[#145a32] transition">
                      Entrar
                    </button>
                    <button onClick={() => navigateTo("cadastro")} className="block w-full rounded-xl bg-[#f47a20] px-4 py-3 text-center text-sm font-bold text-white transition">
                      Cadastre-se grátis
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Content */}
      {view === "home" && <Home anuncios={anuncios} users={users} onOpen={openAnuncio} onNavigate={setView} isLoggedIn={!!currentUser} />}
      {view === "detalhe" && (
        <DetalheAnuncio
          anuncio={selected}
          user={users.find((user) => user.id === selected?.userId)}
          onBack={() => setView("home")}
          comentarios={comentarios}
          onAddComentario={handleAddComentario}
          currentUser={currentUser}
        />
      )}
      {view === "sobre" && <Sobre />}
      {view === "login" && (
        <LoginForm
          onLogin={handleLogin}
          onSwitchToCadastro={() => setView("cadastro")}
          onForgotPassword={() => setView("forgot")}
        />
      )}
      {view === "cadastro" && (
        <CadastroForm
          onCadastro={handleCadastro}
          onSwitchToLogin={() => setView("login")}
        />
      )}
      {view === "forgot" && (
        <ForgotPassword onBack={() => setView("login")} />
      )}
      {view === "painel" && currentUser && (
        <PainelAnunciante
          anuncios={anuncios}
          user={currentUser}
          onCreate={(anuncio) => setAnuncios((items) => [anuncio, ...items])}
          onDelete={(id) => setAnuncios((items) => items.filter((item) => item.id !== id))}
        />
      )}
      {view === "admin" && isAdmin && (
        <AdminPanel
          anuncios={anuncios}
          users={users}
          onStatus={(id, status) => setAnuncios((items) => items.map((item) => item.id === id ? { ...item, status } : item))}
          onDeleteAnuncio={handleDeleteAnuncio}
          onUpdatePlano={handleUpdatePlano}
          onDeleteUser={handleDeleteUser}
          impulsionamentos={impulsionamentos}
          onConfirmarImpulsionamento={handleConfirmarImpulsionamento}
          onRecusarImpulsionamento={handleRecusarImpulsionamento}
        />
      )}

      <footer className="border-t border-stone-200 bg-white px-4 py-10 text-center text-sm text-stone-500">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#145a32]">
                <span className="text-sm font-black text-white">M</span>
              </div>
              <span className="font-bold text-stone-700">Mural MS</span>
            </div>
            <p>© 2026 Mural Digital Mundo Novo · Mato Grosso do Sul</p>
          </div>
          <p className="mt-3 text-xs">Classificados locais, vagas, serviços e promoções da nossa cidade. Feito com ♥ para Mundo Novo.</p>
        </div>
      </footer>

      {/* WhatsApp Flutuante */}
      <WhatsAppFloat />
    </div>
  );
}