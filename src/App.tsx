import { useEffect, useMemo, useState } from "react";
import { AddRecordPage } from "./pages/AddRecordPage";
import { DashboardPage } from "./pages/DashboardPage";
import { InvestPage } from "./pages/InvestPage";
import { ReportsPage } from "./pages/ReportsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { NavBar } from "./components/NavBar";
import { loadAppState, saveAppState } from "./lib/storage";
import { defaultState } from "./data/defaults";
import { AppState, MoneyRecord, Investment } from "./types";
import { aggregateMonthly, calculateInvestmentProfit, formatCurrency } from "./lib/utils";

const pages = ["dashboard", "add", "reports", "invest", "settings"] as const;
export type PageKey = (typeof pages)[number];

function App() {
  const [appState, setAppState] = useState<AppState>(defaultState);
  const [activePage, setActivePage] = useState<PageKey>("dashboard");

  useEffect(() => {
    const state = loadAppState();
    setAppState(state);
  }, []);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const monthlyRecords = useMemo(() => aggregateMonthly(appState.records), [appState.records]);

  const monthIncome = useMemo(
    () => monthlyRecords.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0),
    [monthlyRecords]
  );
  const monthExpense = useMemo(
    () => monthlyRecords.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0),
    [monthlyRecords]
  );

  const totalAssets = useMemo(() => {
    const balance = appState.records.reduce((sum, record) => {
      if (record.type === "income" || record.type === "save") return sum + record.amount;
      return sum - record.amount;
    }, 0);
    return balance + appState.savingsGoal.current;
  }, [appState.records, appState.savingsGoal.current]);

  const goalProgress = useMemo(() => {
    return Math.min(100, (appState.savingsGoal.current / Math.max(1, appState.savingsGoal.target)) * 100);
  }, [appState.savingsGoal]);

  const recentRecords = [...appState.records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);

  const handleAddRecord = (record: MoneyRecord) => {
    setAppState((prev) => {
      const nextGoal = record.type === "save" ? prev.savingsGoal.current + record.amount : prev.savingsGoal.current;
      return {
        ...prev,
        records: [record, ...prev.records],
        savingsGoal: { ...prev.savingsGoal, current: nextGoal }
      };
    });
    setActivePage("dashboard");
  };

  const handleAddInvestment = (investment: Investment) => {
    setAppState((prev) => ({ ...prev, investments: [investment, ...prev.investments] }));
    setActivePage("invest");
  };

  const handleExportCalendar = () => {
    const events = appState.investments.map((invest) => {
      const uid = `${invest.id}@moneyhelper`;
      const start = new Date(invest.endDate).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const end = start;
      return `BEGIN:VEVENT\nUID:${uid}\nSUMMARY:${invest.name} 到期提醒\nDTSTART:${start}\nDTEND:${end}\nDESCRIPTION:本金 ${formatCurrency(invest.principal)}，预计收益 ${formatCurrency(
        calculateInvestmentProfit(invest)
      )}\nEND:VEVENT`;
    });

    const content = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//money-helper//存钱助手//CN\n${events.join("\n")}\nEND:VCALENDAR`;
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "investment-reminders.ics";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-surface px-4 pt-6 pb-32 text-slate-900 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {activePage === "dashboard" && (
          <DashboardPage
            totalAssets={totalAssets}
            monthIncome={monthIncome}
            monthExpense={monthExpense}
            goalProgress={goalProgress}
            savingsGoal={appState.savingsGoal}
            recentRecords={recentRecords}
          />
        )}
        {activePage === "add" && <AddRecordPage accounts={appState.accounts} onAddRecord={handleAddRecord} />}
        {activePage === "reports" && <ReportsPage records={appState.records} />}
        {activePage === "invest" && <InvestPage investments={appState.investments} onAddInvestment={handleAddInvestment} />}
        {activePage === "settings" && <SettingsPage investments={appState.investments} onExportCalendar={handleExportCalendar} />}
      </div>
      <NavBar active={activePage} onChange={(key) => setActivePage(key as PageKey)} />
    </div>
  );
}

export default App;
