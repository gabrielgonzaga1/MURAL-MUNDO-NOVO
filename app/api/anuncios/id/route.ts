// Stub para Next.js 14. Renomeie a pasta `id` para `[id]` ao migrar para Next.
export async function GET() {
  return Response.json({ message: "Buscar anuncio por id e incrementar visualizacoes." });
}

export async function PATCH() {
  return Response.json({ message: "Editar anuncio proprio ou moderar no admin." });
}

export async function DELETE() {
  return Response.json({ message: "Excluir anuncio proprio." });
}