import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-2xl shadow-slate-950/40">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Terra Conecta</p>
          <h1 className="mt-4 text-3xl font-semibold text-white">Acesse sua conta</h1>
          <p className="mt-3 text-sm text-slate-400">
            Use um usuário de demonstração para acessar o protótipo.
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
