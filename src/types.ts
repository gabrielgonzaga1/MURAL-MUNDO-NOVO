export type Categoria =
  | "Empregos"
  | "Imóveis"
  | "Serviços"
  | "Compra e Venda"
  | "Promoções de Lojas"
  | "Eventos";

export type Plano = "GRATUITO" | "BASICO" | "DESTAQUE";

export type StatusAnuncio = "PENDENTE" | "ATIVO" | "EXPIRADO" | "REPROVADO";

export type User = {
  id: string;
  nome: string;
  email: string;
  senha: string;
  whatsapp: string;
  tipo: "PESSOA" | "LOJA";
  plano: Plano;
  planoVencimento?: string;
  logoUrl?: string;
  descricaoLoja?: string;
};

export type Anuncio = {
  id: string;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  preco?: number;
  fotos: string[];
  whatsappContato: string;
  userId: string;
  status: StatusAnuncio;
  destacado: boolean;
  visualizacoes: number;
  criadoEm: string;
  expiraEm: string;
};

export type Banner = {
  id: string;
  imagemUrl: string;
  linkDestino: string;
  anuncianteNome: string;
  ativo: boolean;
  inicioEm: string;
  fimEm: string;
  cliques: number;
};

export type Comentario = {
  id: string;
  anuncioId: string;
  nome: string;
  texto: string;
  criadoEm: string;
};

export type Impulsionamento = {
  id: string;
  linkOuIdAnuncio: string;
  valor: number;
  status: "AGUARDANDO_PAGAMENTO" | "CONFIRMADO" | "RECUSADO";
  solicitadoEm: string;
  ativadoEm?: string;
  expiraEm?: string;
};