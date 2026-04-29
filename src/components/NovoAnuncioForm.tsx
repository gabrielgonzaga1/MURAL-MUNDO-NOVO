import { useState, type FormEvent } from "react";
import { categorias } from "../data/mockData";
import type { Anuncio, Categoria, Plano } from "../types";
import { getLimiteFotos } from "../utils/cloudinary";
import { UploadFotos, type FotoEnviada } from "./UploadFotos";

type Props = {
  userId: string;
  plano: Plano;
  onCreate: (anuncio: Anuncio) => void;
};

export function NovoAnuncioForm({ userId, plano, onCreate }: Props) {
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("Compra e Venda");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [fotos, setFotos] = useState<FotoEnviada[]>([]);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  const limiteFotos = getLimiteFotos(plano);
  const algumUpload = fotos.some((f) => f.uploading);
  const algumErro = fotos.some((f) => !!f.erro);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setSucesso(false);

    if (!titulo.trim() || !descricao.trim() || !whatsapp.trim()) {
      setErro("Preencha título, descrição e WhatsApp.");
      return;
    }

    if (algumUpload) {
      setErro("Aguarde o término do upload das fotos antes de enviar.");
      return;
    }

    if (algumErro) {
      setErro("Existem fotos com erro de upload. Remova-as ou tente enviar de novo.");
      return;
    }

    const fotosValidas = fotos.filter((f) => !f.uploading && !f.erro).map((f) => f.url);

    const agora = new Date();
    const expira = new Date();
    // Tempo no ar conforme plano
    const dias = plano === "DESTAQUE" ? 90 : plano === "BASICO" ? 60 : 30;
    expira.setDate(expira.getDate() + dias);

    onCreate({
      id: crypto.randomUUID(),
      titulo: titulo.trim(),
      categoria,
      descricao: descricao.trim(),
      preco: preco ? Number(preco) : undefined,
      fotos: fotosValidas.length > 0 ? fotosValidas : ["sem-foto"],
      whatsappContato: whatsapp.replace(/\D/g, ""),
      userId,
      status: "PENDENTE",
      destacado: false,
      visualizacoes: 0,
      criadoEm: agora.toISOString().slice(0, 10),
      expiraEm: expira.toISOString().slice(0, 10),
    });

    // Limpa formulário
    setTitulo("");
    setDescricao("");
    setPreco("");
    setWhatsapp("");
    setFotos([]);
    setSucesso(true);
    setTimeout(() => setSucesso(false), 4000);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 sm:p-6">
      <div>
        <h3 className="text-xl font-black text-stone-950">Criar novo anúncio</h3>
        <p className="mt-1 text-xs text-stone-500">
          Plano <strong className="text-[#145a32]">{plano}</strong> · até {limiteFotos} foto{limiteFotos > 1 ? "s" : ""} por anúncio
        </p>
      </div>

      {erro && (
        <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700">
          {erro}
        </div>
      )}

      {sucesso && (
        <div className="rounded-2xl bg-green-50 border border-green-200 px-4 py-3 text-sm font-medium text-green-800">
          ✅ Anúncio enviado para moderação! Em até 2h estará no ar.
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Título *</label>
        <input
          value={titulo}
          onChange={(event) => setTitulo(event.target.value)}
          placeholder="Ex: Bicicleta aro 29 seminova"
          className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-[#145a32] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Categoria *</label>
        <select
          value={categoria}
          onChange={(event) => setCategoria(event.target.value as Categoria)}
          className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-[#145a32] focus:bg-white"
        >
          {categorias.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-stone-700">Descrição *</label>
        <textarea
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
          placeholder="Descreva o que está anunciando: estado, condições, forma de pagamento..."
          rows={4}
          className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-[#145a32] focus:bg-white"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">Preço (opcional)</label>
          <input
            value={preco}
            onChange={(event) => setPreco(event.target.value)}
            placeholder="R$ 0,00"
            type="number"
            min="0"
            step="0.01"
            className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-[#145a32] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-stone-700">WhatsApp com DDD *</label>
          <input
            value={whatsapp}
            onChange={(event) => setWhatsapp(event.target.value)}
            placeholder="67 99999-0000"
            className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-[#145a32] focus:bg-white"
          />
        </div>
      </div>

      {/* Upload de fotos */}
      <UploadFotos fotos={fotos} onChange={setFotos} limite={limiteFotos} />

      <button
        type="submit"
        disabled={algumUpload}
        className="w-full rounded-full bg-[#145a32] px-5 py-3 font-bold text-white transition hover:bg-[#0f4727] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {algumUpload ? (
          <>
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Enviando fotos...
          </>
        ) : (
          "Enviar para moderação"
        )}
      </button>
    </form>
  );
}
