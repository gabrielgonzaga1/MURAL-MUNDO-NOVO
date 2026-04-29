// Stub do webhook Mercado Pago. Validar assinatura antes de ativar plano.
export async function POST() {
  return Response.json({ message: "Pagamento recebido. Atualizar Pagamento e planoVencimento do User." });
}