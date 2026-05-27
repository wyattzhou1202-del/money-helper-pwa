import { Investment, InvestmentStatus, MoneyRecord } from "../types";

export function formatCurrency(amount: number) {
  return amount.toLocaleString("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("zh-CN", {
    month: "2-digit",
    day: "2-digit"
  });
}

export function formatDateFull(value: string) {
  return new Date(value).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
}

export function getInvestmentStatus(investment: Investment): InvestmentStatus {
  const now = new Date();
  const end = new Date(investment.endDate);
  const diffDays = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return "已到期";
  }
  if (diffDays <= 14) {
    return "即将到期";
  }
  return "进行中";
}

export function calculateInvestmentProfit(investment: Investment) {
  const start = new Date(investment.startDate);
  const end = new Date(investment.endDate);
  const months = Math.max(0, (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()));
  const yearlyReturn = investment.principal * (investment.rate / 100);
  const profit = (yearlyReturn / 12) * months;
  return Number(profit.toFixed(0));
}

export function calculateInvestmentTotal(investment: Investment) {
  return investment.principal + calculateInvestmentProfit(investment);
}

export function aggregateMonthly(records: MoneyRecord[]) {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  return records.filter((item) => {
    const date = new Date(item.date);
    return date.getFullYear() === year && date.getMonth() === month;
  });
}
