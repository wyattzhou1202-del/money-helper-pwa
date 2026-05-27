import { useMemo, useState } from "react";
import { MoneyRecord, RecordType } from "../types";
import { formatDateFull } from "../lib/utils";

interface AddRecordPageProps {
  accounts: string[];
  onAddRecord: (record: MoneyRecord) => void;
}

const categories: Record<RecordType, string[]> = {
  income: ["工资", "奖学金", "兼职", "红包"],
  expense: ["餐饮", "娱乐", "学习", "交通", "数码", "生活"],
  save: ["存钱记录"]
};

export function AddRecordPage({ accounts, onAddRecord }: AddRecordPageProps) {
  const [type, setType] = useState<RecordType>("expense");
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState(categories.expense[0]);
  const [account, setAccount] = useState(accounts[0] ?? "现金");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState("");

  const typeOptions = [
    { value: "income", label: "收入" },
    { value: "expense", label: "支出" },
    { value: "save", label: "存钱" }
  ] as const;

  const categoryOptions = useMemo(() => categories[type], [type]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (amount <= 0) return;
    onAddRecord({
      id: `r_${Date.now()}`,
      type,
      amount,
      category,
      account,
      date,
      note,
    });
    setAmount(0);
    setNote("");
  };

  return (
    <div className="space-y-5 pb-32">
      <div className="mb-5">
        <p className="text-sm text-gray-500">添加新记录</p>
        <h1 className="text-2xl font-semibold text-slate-900">记一笔</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {typeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setType(option.value);
                setCategory(categories[option.value][0]);
              }}
              className={`rounded-3xl border px-4 py-3 text-sm font-medium transition ${
                type === option.value
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-700"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">金额</label>
            <input
              type="number"
              value={amount > 0 ? amount : ""}
              onChange={(event) => setAmount(Number(event.target.value))}
              placeholder="请输入金额"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg outline-none transition focus:border-emerald-400"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">分类</label>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                >
                  {categoryOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">账户</label>
                <select
                  value={account}
                  onChange={(event) => setAccount(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                >
                  {accounts.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">日期</label>
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">备注</label>
                <input
                  type="text"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="可选"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-3xl bg-slate-900 px-5 py-4 text-white transition hover:bg-slate-800"
            >
              保存记录
            </button>
          </div>
        </div>
      </form>
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <p className="text-sm text-gray-500">可记录收入、支出和存钱记录，支持后续统计分析。</p>
        <p className="mt-2 text-sm text-slate-700">示例：工资、午餐、读书、目标基金。</p>
      </div>
    </div>
  );
}
