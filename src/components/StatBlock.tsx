interface StatBlockProps {
  label: string;
  value: string;
  accent?: string;
}

export function StatBlock({ label, value, accent = "text-slate-900" }: StatBlockProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`mt-2 text-xl font-semibold ${accent}`}>{value}</p>
    </div>
  );
}
