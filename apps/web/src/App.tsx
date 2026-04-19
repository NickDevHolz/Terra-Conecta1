function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Terra Conecta</p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">Protótipo Web</h1>
          </div>
          <nav className="flex gap-4 text-sm text-slate-300">
            <a href="#" className="transition hover:text-white">Dashboard</a>
            <a href="#" className="transition hover:text-white">Gestão</a>
            <a href="#" className="transition hover:text-white">Solicitações</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 shadow-[0_30px_80px_-40px_rgba(17,24,39,0.9)]">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-1 text-sm font-medium text-cyan-300 ring-1 ring-cyan-300/20">
                Fundação visual
              </span>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Estrutura frontend pronta para evolução.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Esta fase prepara o design system, o layout base e os primeiros componentes de navegação para o protótipo.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-7 shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Status</p>
              <div className="mt-6 space-y-4 text-slate-200">
                <p>✔️ Roteamento base</p>
                <p>✔️ Tailwind configurado</p>
                <p>✔️ Tipagem do React pronta</p>
                <p>✔️ Layout inicial do dashboard</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h3 className="text-xl font-semibold text-white">Modo de uso</h3>
            <p className="mt-4 text-slate-400">
              Continue a construção adicionando rotas, páginas de autenticação, cards de métricas e componentes de formulário.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h3 className="text-xl font-semibold text-white">Próximo passo</h3>
            <p className="mt-4 text-slate-400">
              Implementar a navegação e o shell do sistema na próxima fase, usando a base visual criada aqui.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;
