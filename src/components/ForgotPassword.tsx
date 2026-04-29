import { useState } from "react";

type Props = {
  onBack: () => void;
};

export function ForgotPassword({ onBack }: Props) {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    if (!email.trim()) {
      setErro("Preencha seu e-mail");
      return;
    }

    // Simular envio
    setEnviado(true);
  }

  return (
    <main className="min-h-screen bg-[#fbfaf6] px-4 py-8 sm:py-16">
      <div className="mx-auto w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#145a32]">
            <span className="text-2xl font-black text-white">M</span>
          </div>
          <h1 className="text-2xl font-black text-stone-950">Recuperar senha</h1>
          <p className="mt-2 text-stone-600">Enviaremos um link para redefinir sua senha</p>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          {enviado ? (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-stone-950">E-mail enviado!</h2>
              <p className="mt-2 text-stone-600">
                Verifique sua caixa de entrada e clique no link para redefinir sua senha.
              </p>
              <p className="mt-4 text-sm text-stone-500">
                Não recebeu? Verifique a pasta de spam ou tente novamente.
              </p>
              <button
                type="button"
                onClick={onBack}
                className="mt-6 w-full rounded-full bg-[#145a32] px-6 py-3 font-bold text-white transition hover:bg-[#0f4727]"
              >
                Voltar para login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {erro && (
                <div className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {erro}
                </div>
              )}

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-stone-700">
                  E-mail cadastrado
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-stone-950 outline-none transition focus:border-[#145a32] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#145a32] px-6 py-3 font-bold text-white transition hover:bg-[#0f4727]"
              >
                Enviar link de recuperação
              </button>

              <button
                type="button"
                onClick={onBack}
                className="mt-4 w-full text-center text-sm font-medium text-stone-600 hover:text-[#145a32]"
              >
                Voltar para login
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
