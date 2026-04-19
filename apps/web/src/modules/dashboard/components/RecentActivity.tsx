import type { RecentActivityItem } from '../model/dashboard.model';

interface RecentActivityProps {
  items: RecentActivityItem[];
}

export function RecentActivity({ items }: RecentActivityProps) {
  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/70 p-6 shadow-lg shadow-slate-950/10">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300/80">Atividade recente</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Últimos eventos</h3>
        </div>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4">
            <p className="font-semibold text-white">{item.title}</p>
            <p className="mt-1 text-sm text-slate-400">{item.description}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500">{item.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
