# Mural Digital Mundo Novo

MVP de micro SaaS para classificados locais em Mundo Novo, MS. A interface funcional esta implementada em React + Vite + Tailwind CSS, e a arquitetura de producao sugerida esta documentada para migracao direta para Next.js 14 com PostgreSQL, Prisma, NextAuth, Cloudinary, Mercado Pago e Resend/Brevo.

## O que esta pronto

- Home mobile-first com marca forte, banner patrocinado rotativo e feed publico.
- Filtros por categoria e busca por palavra-chave.
- Pagina de detalhe do anuncio com contador de visualizacoes e contato por WhatsApp.
- Secao Lojas Parceiras com diferenciacao por plano.
- Pagina Quem Somos.
- Area do anunciante simulada com criacao e exclusao de anuncios proprios.
- Painel admin simulado com metricas e aprovacao/reprovacao de anuncios.
- Pagina de lancamento com contador regressivo, lista de espera e compartilhamento no WhatsApp.
- Componentes principais em `src/components`.
- Schema Prisma completo em `prisma/schema.prisma`.
- Stubs de API estilo Next.js em `app/api`.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Estrutura principal

- `src/App.tsx`: entrada da aplicacao e navegacao do MVP.
- `src/components/AnuncioCard.tsx`: card/list item de anuncio.
- `src/components/BannerRotativo.tsx`: banner patrocinado rotativo.
- `src/components/FiltroCategorias.tsx`: filtros por categoria.
- `src/components/FeedAnuncios.tsx`: feed com ordenacao por destaque e plano.
- `src/components/NovoAnuncioForm.tsx`: formulario de novo anuncio.
- `src/components/PlanosCard.tsx`: apresentacao dos planos.
- `src/data/mockData.ts`: dados mockados para demonstracao.
- `prisma/schema.prisma`: modelos User, Anuncio, Banner e Pagamento.

## Deploy recomendado em producao

1. Crie o banco PostgreSQL no Railway ou Supabase.
2. Copie `.env.example` para `.env` e preencha as variaveis.
3. Em um projeto Next.js 14, instale Prisma, NextAuth, Cloudinary, Mercado Pago e Resend.
4. Rode `npx prisma migrate deploy` no ambiente de producao.
5. Publique o frontend/API na Vercel.
6. Configure `DATABASE_URL`, `NEXTAUTH_SECRET`, credenciais Cloudinary, Mercado Pago e Resend no painel da Vercel.
7. Configure o webhook do Mercado Pago para `/api/webhooks/mercado-pago`.
8. Aponte o dominio local, por exemplo `muralms.com.br`, para a Vercel.

## Regras de monetizacao implementaveis no backend

- Gratuito: ate 3 anuncios ativos, 2 fotos, 30 dias.
- Loja Basico: ate 10 anuncios ativos, 5 fotos, 60 dias, badge e prioridade no feed.
- Loja Destaque: anuncios ilimitados, 10 fotos, 90 dias, parceiro oficial e fixacao por categoria.
- Banner Patrocinado: R$ 150/mes por slot com ate 3 anunciantes em rodizio.
- Anuncio Impulsionado: R$ 19 por 7 dias no topo da categoria.

## Proxima etapa tecnica

Migrar a SPA para Next.js App Router, conectar Prisma Client aos route handlers e substituir os dados mockados por consultas reais. Os arquivos em `app/api` servem como mapa inicial dos endpoints.