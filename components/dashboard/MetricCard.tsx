interface MetricCardProps {
  label: string;
  value: string;
  change: string;
}

export default function MetricCard({
  label,
  value,
  change,
}: MetricCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-sm text-slate-400">{label}</p>

      <div className="mt-4 flex items-end justify-between gap-2">
        <p className="text-3xl font-bold">{value}</p>

        <span className="text-xs font-medium text-emerald-400">
          {change}
        </span>
      </div>
    </div>
  );
}