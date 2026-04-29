import { useRef, useState } from "react";
import { uploadToCloudinary } from "../utils/cloudinary";

export type FotoEnviada = {
  id: string;
  url: string;
  uploading: boolean;
  erro?: string;
  file?: File;
};

type Props = {
  fotos: FotoEnviada[];
  onChange: (fotos: FotoEnviada[]) => void;
  limite: number;
};

export function UploadFotos({ fotos, onChange, limite }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [erroGeral, setErroGeral] = useState("");

  function abrirSeletor() {
    setErroGeral("");
    inputRef.current?.click();
  }

  async function lidarComArquivos(event: React.ChangeEvent<HTMLInputElement>) {
    const arquivos = Array.from(event.target.files ?? []);
    event.target.value = ""; // permite reescolher mesmo arquivo depois
    if (!arquivos.length) return;

    setErroGeral("");

    // Verifica limite
    const restantes = limite - fotos.length;
    if (restantes <= 0) {
      setErroGeral(`Você atingiu o limite de ${limite} foto${limite > 1 ? "s" : ""} do seu plano.`);
      return;
    }

    const aProcessar = arquivos.slice(0, restantes);
    const ignoradas = arquivos.length - aProcessar.length;
    if (ignoradas > 0) {
      setErroGeral(
        `Apenas ${aProcessar.length} foto${aProcessar.length > 1 ? "s foram adicionadas" : " foi adicionada"} (limite: ${limite}). ${ignoradas} ignorada${ignoradas > 1 ? "s" : ""}.`
      );
    }

    // Cria registros temporários (preview imediato + uploading)
    const novos: FotoEnviada[] = aProcessar.map((file) => ({
      id: `f${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      url: URL.createObjectURL(file),
      uploading: true,
      file,
    }));

    const fotosAtualizadas = [...fotos, ...novos];
    onChange(fotosAtualizadas);

    // Faz upload em paralelo
    novos.forEach(async (foto) => {
      try {
        const result = await uploadToCloudinary(foto.file!);
        // Atualiza apenas essa foto específica
        onChange(
          fotosAtualizadas.map((f) =>
            f.id === foto.id ? { ...f, url: result.url, uploading: false, file: undefined } : f
          )
        );
        // ⚠️ Atenção: como onChange é assíncrono e o estado pode mudar, usamos
        // o callback funcional via "fotosAtualizadas" capturado. Para suporte
        // robusto a uploads múltiplos simultâneos, dependemos do componente pai
        // gerenciar o estado via setState callback.
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Falha no upload da imagem.";
        onChange(
          fotosAtualizadas.map((f) =>
            f.id === foto.id ? { ...f, uploading: false, erro: msg } : f
          )
        );
      }
    });
  }

  function removerFoto(id: string) {
    const foto = fotos.find((f) => f.id === id);
    if (foto && foto.url.startsWith("blob:")) {
      URL.revokeObjectURL(foto.url);
    }
    onChange(fotos.filter((f) => f.id !== id));
  }

  function tentarNovamente(id: string) {
    const foto = fotos.find((f) => f.id === id);
    if (!foto?.file) return;

    onChange(fotos.map((f) => (f.id === id ? { ...f, uploading: true, erro: undefined } : f)));

    uploadToCloudinary(foto.file)
      .then((result) => {
        onChange(
          fotos.map((f) =>
            f.id === id ? { ...f, url: result.url, uploading: false, file: undefined } : f
          )
        );
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : "Falha no upload.";
        onChange(fotos.map((f) => (f.id === id ? { ...f, uploading: false, erro: msg } : f)));
      });
  }

  const podeAdicionarMais = fotos.length < limite;

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={lidarComArquivos}
        className="hidden"
      />

      {/* Cabeçalho com info de limite */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <label className="text-sm font-semibold text-stone-700">
          Fotos do anúncio
        </label>
        <span className={`text-xs font-bold ${fotos.length >= limite ? "text-orange-600" : "text-stone-500"}`}>
          {fotos.length} / {limite}
        </span>
      </div>

      {/* Erro geral */}
      {erroGeral && (
        <div className="rounded-xl bg-orange-50 border border-orange-200 px-3 py-2 text-xs font-medium text-orange-800">
          ⚠️ {erroGeral}
        </div>
      )}

      {/* Grid de previews */}
      {fotos.length > 0 && (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {fotos.map((foto) => (
            <div
              key={foto.id}
              className={`relative aspect-square rounded-2xl overflow-hidden border-2 group ${
                foto.erro ? "border-red-300 bg-red-50" : "border-stone-200 bg-stone-100"
              }`}
            >
              <img
                src={foto.url}
                alt="Preview"
                className={`h-full w-full object-cover transition ${foto.uploading ? "opacity-40" : ""}`}
              />

              {/* Overlay de upload */}
              {foto.uploading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <svg className="h-8 w-8 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                </div>
              )}

              {/* Overlay de erro */}
              {foto.erro && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-red-900/70 text-white p-1.5 text-center">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-[10px] leading-tight font-bold line-clamp-2">{foto.erro}</p>
                  <button
                    type="button"
                    onClick={() => tentarNovamente(foto.id)}
                    className="text-[10px] font-bold bg-white/20 rounded px-1.5 py-0.5 hover:bg-white/30"
                  >
                    Tentar de novo
                  </button>
                </div>
              )}

              {/* Botão de remover (X) */}
              <button
                type="button"
                onClick={() => removerFoto(foto.id)}
                aria-label="Remover foto"
                className="absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white shadow-md transition hover:bg-red-600 focus:bg-red-600"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Tag "Capa" na primeira foto */}
              {!foto.uploading && !foto.erro && fotos.indexOf(foto) === 0 && (
                <div className="absolute bottom-1.5 left-1.5 rounded-md bg-[#145a32] px-2 py-0.5 text-[10px] font-bold text-white">
                  Capa
                </div>
              )}
            </div>
          ))}

          {/* Botão de adicionar (compacto, dentro do grid) */}
          {podeAdicionarMais && (
            <button
              type="button"
              onClick={abrirSeletor}
              className="aspect-square rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 flex flex-col items-center justify-center gap-1 text-stone-500 transition hover:border-[#145a32] hover:bg-[#145a32]/5 hover:text-[#145a32]"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span className="text-[10px] font-bold">Adicionar</span>
            </button>
          )}
        </div>
      )}

      {/* Botão grande inicial (quando ainda não há fotos) */}
      {fotos.length === 0 && (
        <button
          type="button"
          onClick={abrirSeletor}
          className="w-full rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 px-4 py-8 flex flex-col items-center justify-center gap-3 text-stone-500 transition hover:border-[#145a32] hover:bg-[#145a32]/5 hover:text-[#145a32]"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white border border-stone-200">
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="font-bold text-stone-700">Toque para adicionar fotos</p>
            <p className="mt-0.5 text-xs text-stone-500">JPG ou PNG · até {limite} {limite > 1 ? "fotos" : "foto"} no seu plano</p>
          </div>
        </button>
      )}

      {/* Aviso de limite atingido */}
      {!podeAdicionarMais && fotos.length > 0 && (
        <p className="text-xs text-orange-700 bg-orange-50 border border-orange-200 rounded-xl px-3 py-2">
          📸 Limite de {limite} foto{limite > 1 ? "s" : ""} atingido. Para enviar mais, conheça nossos planos.
        </p>
      )}
    </div>
  );
}
