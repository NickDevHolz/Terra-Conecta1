import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GuestRoute } from './modules/auth/components/GuestRoute';
import { ProtectedRoute } from './modules/auth/components/ProtectedRoute';
import { LoginPage } from './modules/auth/pages/LoginPage';
import { useSessionStore } from './modules/auth/store/session-store';
import { DashboardPage } from './modules/dashboard/pages/DashboardPage';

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
        <DashboardPage />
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
