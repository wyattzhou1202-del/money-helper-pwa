export type RecordType = "income" | "expense" | "save";

export interface MoneyRecord {
  id: string;
  type: RecordType;
  amount: number;
  category: string;
  account: string;
  date: string;
  note: string;
}

export type InvestmentStatus = "进行中" | "即将到期" | "已到期";

export interface Investment {
  id: string;
  name: string;
  principal: number;
  rate: number;
  startDate: string;
  endDate: string;
}

export interface AppState {
  records: MoneyRecord[];
  investments: Investment[];
  savingsGoal: {
    target: number;
    current: number;
  };
  accounts: string[];
}
