import type { StatusPanelItem } from '../model/dashboard.model';

interface StatusPanelProps {
  items: StatusPanelItem[];
}

export function StatusPanel({ items }: StatusPanelProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
          <div className="flex items-center gap-3">
            <span className={`text-2xl ${item.color}`}>{item.icon}</span>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">{item.title}</p>
              <p className="mt-2 text-3xl font-semibold text-white">{item.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
