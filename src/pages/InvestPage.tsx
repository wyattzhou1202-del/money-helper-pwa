import { useMemo, useState } from "react";
import { Card } from "../components/Card";
import { formatCurrency, formatDateFull, getInvestmentStatus, calculateInvestmentProfit, calculateInvestmentTotal } from "../lib/utils";
import { Investment } from "../types";

interface InvestPageProps {
  investments: Investment[];
  onAddInvestment: (investment: Investment) => void;
}

export function InvestPage({ investments, onAddInvestment }: InvestPageProps) {
  const [name, setName] = useState("");
  const [principal, setPrincipal] = useState(0);
  const [rate, setRate] = useState(4.0);
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(new Date(new Date().setMonth(new Date().getMonth() + 6)).toISOString().slice(0, 10));

  const statusCounts = useMemo(() => {
    return investments.reduce(
      (map, item) => {
        const status = getInvestmentStatus(item);
        map[status] = (map[status] || 0) + 1;
        return map;
      },
      { "进行中": 0, "即将到期": 0, "已到期": 0 }
    );
  }, [investments]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name || principal <= 0 || rate <= 0 || new Date(endDate) <= new Date(startDate)) return;
    onAddInvestment({
      id: `i_${Date.now()}`,
      name,
      principal,
      rate,
      startDate,
      endDate
    });
    setName("");
    setPrincipal(0);
    setRate(4);
  };

  return (
    <div className="space-y-5 pb-32">
      <div>
        <p className="text-sm text-gray-500">定投管理</p>
        <h1 className="text-2xl font-semibold text-slate-900">智能定投</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {(["进行中", "即将到期", "已到期"] as const).map((label) => (
          <Card key={label} className="p-4 text-center">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{statusCounts[label]}</p>
          </Card>
        ))}
      </div>
      <Card>
        <div className="space-y-4">
          <h2 className="text-base font-semibold text-slate-900">新增定投</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="产品名称"
                className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
              <input
                type="number"
                value={principal > 0 ? principal : ""}
                onChange={(event) => setPrincipal(Number(event.target.value))}
                placeholder="本金"
                className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="number"
                step="0.1"
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                placeholder="年化利率 (%)"
                className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
              <input
                type="date"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </div>
            <button className="w-full rounded-3xl bg-slate-900 px-5 py-4 text-white transition hover:bg-slate-800">
              添加定投
            </button>
          </form>
        </div>
      </Card>
      <div className="space-y-3">
        {investments.map((investment) => {
          const status = getInvestmentStatus(investment);
          const profit = calculateInvestmentProfit(investment);
          const total = calculateInvestmentTotal(investment);
          return (
            <div key={investment.id} className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-slate-900">{investment.name}</p>
                  <p className="mt-2 text-sm text-gray-500">{formatDateFull(investment.startDate)} → {formatDateFull(investment.endDate)}</p>
                </div>
                <span className={`rounded-2xl px-3 py-1 text-xs font-semibold ${
                  status === "已到期" ? "bg-slate-100 text-slate-700" : status === "即将到期" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                }`}>
                  {status}
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-50 p-3">
                  <p className="text-xs text-gray-500">本金</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{formatCurrency(investment.principal)}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-3">
                  <p className="text-xs text-gray-500">年化</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{investment.rate}%</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-3">
                  <p className="text-xs text-gray-500">预计收益</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{formatCurrency(profit)}</p>
                </div>
              </div>
              <div className="mt-4 rounded-3xl bg-slate-50 p-3 text-sm text-slate-700">
                到期总额 {formatCurrency(total)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
