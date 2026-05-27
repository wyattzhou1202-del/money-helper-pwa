import { MoneyRecord } from "../types";
import { formatCurrency, formatDate } from "../lib/utils";

interface RecordItemProps {
  record: MoneyRecord;
}

export function RecordItem({ record }: RecordItemProps) {
  const isIncome = record.type === "income";
  return (
    <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm">
      <div>
        <p className="text-sm font-medium text-slate-900">{record.category}</p>
        <p className="text-xs text-gray-500">{formatDate(record.date)} · {record.account}</p>
      </div>
      <div className={`text-lg font-semibold ${isIncome ? "text-emerald-600" : "text-slate-900"}`}>
        {isIncome ? "+" : "-"}{formatCurrency(record.amount)}
      </div>
    </div>
  );
}
