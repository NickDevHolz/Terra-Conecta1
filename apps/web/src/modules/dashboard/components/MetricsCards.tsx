import type { MetricCard } from '../model/dashboard.model';

interface MetricsCardsProps {
  metrics: MetricCard[];
}

export function MetricsCards({ metrics }: MetricsCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {metrics.map((metric) => (
        <article key={metric.title} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6 shadow-lg shadow-slate-950/20">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300/80">{metric.title}</p>
          <p className="mt-4 text-4xl font-semibold text-white">{metric.value}</p>
          <p className="mt-2 text-sm text-emerald-300">{metric.delta}</p>
          <p className="mt-4 text-sm leading-6 text-slate-400">{metric.description}</p>
        </article>
      ))}
    </div>
  );
}
