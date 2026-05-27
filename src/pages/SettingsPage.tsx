import { Investment } from "../types";
import { formatDateFull, formatCurrency, calculateInvestmentProfit, calculateInvestmentTotal } from "../lib/utils";

interface SettingsPageProps {
  investments: Investment[];
  onExportCalendar: () => void;
}

export function SettingsPage({ investments, onExportCalendar }: SettingsPageProps) {
  return (
    <div className="space-y-5 pb-32">
      <div>
        <p className="text-sm text-gray-500">设置与提醒</p>
        <h1 className="text-2xl font-semibold text-slate-900">轻松管理</h1>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-900">到期提醒导出</p>
            <p className="mt-2 text-sm text-gray-500">将定投到期信息导出到日历，方便手机提醒。</p>
          </div>
          <button
            onClick={onExportCalendar}
            className="rounded-3xl bg-slate-900 px-4 py-3 text-sm text-white transition hover:bg-slate-800"
          >
            导出 ICS
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {investments.map((investment) => {
          const profit = calculateInvestmentProfit(investment);
          const total = calculateInvestmentTotal(investment);
          return (
            <div key={investment.id} className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-slate-900">{investment.name}</p>
                  <p className="mt-1 text-sm text-gray-500">到期 {formatDateFull(investment.endDate)}</p>
                </div>
                <div className="text-right text-sm text-slate-700">
                  <p>预计收益 {formatCurrency(profit)}</p>
                  <p className="mt-1">到期总额 {formatCurrency(total)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <p className="text-sm text-gray-500">提醒功能已预留，后续可接入本地日历或推送服务。</p>
      </div>
    </div>
  );
}
