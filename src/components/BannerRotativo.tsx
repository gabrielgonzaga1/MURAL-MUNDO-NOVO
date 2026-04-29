import { useEffect, useState } from "react";
import type { Banner } from "../types";

type Props = {
  banners: Banner[];
};

export function BannerRotativo({ banners }: Props) {
  const ativos = banners.filter((banner) => banner.ativo);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (ativos.length <= 1) return;
    const interval = window.setInterval(() => {
      setCurrent((value) => (value + 1) % ativos.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [ativos.length]);

  if (!ativos.length) return null;

  const banner = ativos[current];

  return (
    <a
      href={banner.linkDestino}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden bg-[#f47a20] px-4 py-3 text-white shadow-sm transition hover:bg-[#e46b17]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 text-sm sm:text-base">
        <span className="font-semibold">Espaço patrocinado</span>
        <span className="line-clamp-1 text-right font-medium">{banner.imagemUrl}</span>
      </div>
    </a>
  );
}