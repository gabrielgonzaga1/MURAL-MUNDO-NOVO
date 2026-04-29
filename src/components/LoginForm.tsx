import { useState } from "react";

type Props = {
  onLogin: (email: string, senha: string) => string | null;
  onSwitchToCadastro: () => void;
  onForgotPassword: () => void;
};

export function LoginForm({ onLogin, onSwitchToCadastro, onForgotPassword }: Props) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    if (!email.trim() || !senha.trim()) {
      setErro("Preencha todos os campos");
      return;
    }

    const resultado = onLogin(email, senha);
    if (resultado) {
      setErro(resultado);
    }
  }

  return (
    <main className="min-h-screen bg-[#fbfaf6] px-4 py-8 sm:py-16">
      <div className="mx-auto w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#145a32]">
            <span className="text-2xl font-black text-white">M</span>
          </div>
          <h1 className="text-2xl font-black text-stone-950">Entrar no Mural MS</h1>
          <p className="mt-2 text-stone-600">Acesse sua conta para gerenciar anúncios</p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          {erro && (
            <div className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {erro}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-stone-700">
                E-mail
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

            <div>
              <label htmlFor="senha" className="mb-2 block text-sm font-semibold text-stone-700">
                Senha
              </label>
              <div className="relative">
                <input
                  id="senha"
                  type={showPassword ? "text" : "password"}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 pr-12 text-stone-950 outline-none transition focus:border-[#145a32] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onForgotPassword}
            className="mt-3 block text-right text-sm font-medium text-[#145a32] hover:underline"
          >
            Esqueceu a senha?
          </button>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-[#145a32] px-6 py-3 font-bold text-white transition hover:bg-[#0f4727]"
          >
            Entrar
          </button>

          <div className="mt-6 text-center">
            <p className="text-stone-600">
              Não tem conta?{" "}
              <button
                type="button"
                onClick={onSwitchToCadastro}
                className="font-bold text-[#145a32] hover:underline"
              >
                Cadastre-se grátis
              </button>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
