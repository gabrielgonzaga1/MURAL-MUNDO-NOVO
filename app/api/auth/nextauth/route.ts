// Stub para NextAuth.js. Renomeie a pasta `nextauth` para `[...nextauth]` ao migrar para Next.
// Em producao: comparar senha com bcrypt e retornar id, nome, email, plano e tipo.
export async function GET() {
  return Response.json({ message: "NextAuth handler GET." });
}

export async function POST() {
  return Response.json({ message: "NextAuth handler POST." });
}