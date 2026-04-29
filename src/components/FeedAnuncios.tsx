import type { Anuncio, User } from "../types";
import { AnuncioCard } from "./AnuncioCard";

type Props = {
  anuncios: Anuncio[];
  users: User[];
  onOpen: (id: string) => void;
};

const planoPeso = { DESTAQUE: 0, BASICO: 1, GRATUITO: 2 } as const;

export function FeedAnuncios({ anuncios, users, onOpen }: Props) {
  const ordenados = [...anuncios].sort((a, b) => {
    const userA = users.find((user) => user.id === a.userId);
    const userB = users.find((user) => user.id === b.userId);
    if (a.destacado !== b.destacado) return a.destacado ? -1 : 1;
    return planoPeso[userA?.plano ?? "GRATUITO"] - planoPeso[userB?.plano ?? "GRATUITO"];
  });

  if (!ordenados.length) {
    return <p className="py-10 text-center text-stone-500">Nenhum anúncio encontrado para esses filtros.</p>;
  }

  return (
    <div>
      {ordenados.map((anuncio) => (
        <AnuncioCard
          key={anuncio.id}
          anuncio={anuncio}
          anunciante={users.find((user) => user.id === anuncio.userId)}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}