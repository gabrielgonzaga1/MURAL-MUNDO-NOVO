// Stub para Next.js 14. Conectar ao Prisma Client no projeto de producao.
export async function GET() {
  return Response.json({ message: "Listar anuncios com filtros de categoria, busca e status ATIVO." });
}

export async function POST() {
  return Response.json({ message: "Criar anuncio PENDENTE validando limite por plano e fotos no Cloudinary." }, { status: 201 });
}