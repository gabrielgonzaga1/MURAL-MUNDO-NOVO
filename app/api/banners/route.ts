// Stub para CRUD de banners patrocinados com upload da imagem no Cloudinary.
export async function GET() {
  return Response.json({ message: "Listar banners ativos dentro do periodo." });
}

export async function POST() {
  return Response.json({ message: "Criar banner com imagemUrl, linkDestino e periodo." }, { status: 201 });
}