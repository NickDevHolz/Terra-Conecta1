import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GuestRoute } from './modules/auth/components/GuestRoute';
import { ProtectedRoute } from './modules/auth/components/ProtectedRoute';
import { LoginPage } from './modules/auth/pages/LoginPage';
import { useSessionStore } from './modules/auth/store/session-store';

function AppShell() {
  const user = useSessionStore((state) => state.user);
  const clearSession = useSessionStore((state) => state.clearSession);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Terra Conecta</p>
            <h1 className="text-2xl font-semibold text-white">Painel de Controle</h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-300">
            <span>{user?.name}</span>
            <button
              type="button"
              onClick={clearSession}
              className="rounded-2xl border border-slate-700 bg-slate-900/90 px-4 py-2 transition hover:border-cyan-300 hover:text-white"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 shadow-[0_30px_80px_-40px_rgba(17,24,39,0.9)]">
          <h2 className="text-3xl font-semibold text-white">Bem-vindo ao protótipo</h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            A autenticação está ativa. A partir daqui, podemos construir o dashboard, gestão e fluxos operacionais.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
              <h3 className="text-lg font-semibold text-white">Acesso protegido</h3>
              <p className="mt-3 text-slate-400">Somente usuários autenticados conseguem ver este conteúdo.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
              <h3 className="text-lg font-semibold text-white">Próximos passos</h3>
              <p className="mt-3 text-slate-400">Implementar o dashboard inicial, gestão de usuárias e solicitações.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
