import { MetricsCards } from '../components/MetricsCards';
import { RecentActivity } from '../components/RecentActivity';
import { StatusPanel } from '../components/StatusPanel';
import { getMetrics, getRecentActivities, getStatusItems } from '../services/dashboard-service';

export function DashboardPage() {
  const metrics = getMetrics();
  const statusItems = getStatusItems();
  const recentActivities = getRecentActivities();

  return (
    <div className="space-y-10">
      <header className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 shadow-[0_30px_80px_-40px_rgba(17,24,39,0.9)]">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Dashboard</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Visão geral da operação</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
          Dados em tempo de demonstração para acompanhar fluxo de solicitações, usuárias e alertas.
        </p>
      </header>

      <section className="space-y-6">
        <MetricsCards metrics={metrics} />
        <StatusPanel items={statusItems} />
      </section>

      <section>
        <RecentActivity items={recentActivities} />
      </section>
    </div>
  );
}
