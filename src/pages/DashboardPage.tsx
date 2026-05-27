import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { RecordItem } from "../components/RecordItem";
import { StatBlock } from "../components/StatBlock";
import { MoneyRecord } from "../types";
import { formatCurrency } from "../lib/utils";

interface DashboardPageProps {
  totalAssets: number;
  monthIncome: number;
  monthExpense: number;
  goalProgress: number;
  savingsGoal: { target: number; current: number };
  recentRecords: MoneyRecord[];
}

export function DashboardPage({
  totalAssets,
  monthIncome,
  monthExpense,
  goalProgress,
  savingsGoal,
  recentRecords
}: DashboardPageProps) {
  return (
    <div className="space-y-5 pb-32">
      <Header title="仪表盘" subtitle="随手存钱，轻松管理" />
      <div className="grid gap-4 sm:grid-cols-2">
        <StatBlock label="总资产" value={formatCurrency(totalAssets)} accent="text-slate-900" />
        <StatBlock label="本月收入" value={formatCurrency(monthIncome)} accent="text-emerald-600" />
        <StatBlock label="本月支出" value={formatCurrency(monthExpense)} accent="text-slate-900" />
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
          <p className="text-sm text-gray-500">存钱目标</p>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-2xl font-semibold text-slate-900">{formatCurrency(savingsGoal.current)}</p>
              <p className="text-sm text-gray-500">目标 {formatCurrency(savingsGoal.target)}</p>
            </div>
            <span className="text-sm font-semibold text-emerald-600">{Math.round(goalProgress)}%</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${Math.min(goalProgress, 100)}%` }} />
          </div>
        </div>
      </div>
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">最近记录</h2>
          <span className="text-sm text-gray-500">仅展示最新 3 条</span>
        </div>
        <div className="space-y-3">
          {recentRecords.length > 0 ? (
            recentRecords.map((record) => <RecordItem key={record.id} record={record} />)
          ) : (
            <p className="text-sm text-gray-500">暂无记录，快去添加第一笔吧。</p>
          )}
        </div>
      </Card>
    </div>
  );
}
