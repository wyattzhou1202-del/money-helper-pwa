import { AppState } from "../types";

export const defaultState: AppState = {
  records: [
    {
      id: "r1",
      type: "income",
      amount: 1200,
      category: "兼职",
      account: "支付宝",
      date: new Date().toISOString().slice(0, 10),
      note: "周末加班收入"
    },
    {
      id: "r2",
      type: "expense",
      amount: 68,
      category: "餐饮",
      account: "现金",
      date: new Date().toISOString().slice(0, 10),
      note: "午餐"
    },
    {
      id: "r3",
      type: "expense",
      amount: 72,
      category: "学习",
      account: "银行卡",
      date: new Date().toISOString().slice(0, 10),
      note: "文字课材料"
    }
  ],
  investments: [
    {
      id: "i1",
      name: "目标基金",
      principal: 3000,
      rate: 4.2,
      startDate: new Date(new Date().setMonth(new Date().getMonth() - 2)).toISOString().slice(0, 10),
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 10)).toISOString().slice(0, 10)
    }
  ],
  savingsGoal: {
    target: 15000,
    current: 5600
  },
  accounts: ["现金", "支付宝", "银行卡"]
};
