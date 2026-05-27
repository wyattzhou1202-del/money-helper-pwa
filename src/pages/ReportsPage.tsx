import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend } from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";
import { MoneyRecord } from "../types";
import { Card } from "../components/Card";
import { formatCurrency } from "../lib/utils";

ChartJS.register(ArcElement, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend);

interface ReportsPageProps {
  records: MoneyRecord[];
}

const categoryColors = ["#16a34a", "#0f172a", "#4b5563", "#0ea5e9", "#f97316", "#9333ea"];
const monthLabels = ["-5月", "-4月", "-3月", "-2月", "-1月", "本月"];

export function ReportsPage({ records }: ReportsPageProps) {
  const expenseRecords = records.filter((item) => item.type === "expense");
  const categoryMap = expenseRecords.reduce<Record<string, number>>((map, record) => {
    map[record.category] = (map[record.category] || 0) + record.amount;
    return map;
  }, {});

  const categoryLabels = Object.keys(categoryMap);
  const categoryValues = categoryLabels.map((key) => categoryMap[key]);
  const totalExpense = categoryValues.reduce((sum, value) => sum + value, 0);

  const trend = monthLabels.map((label, index) => {
    const offset = 5 - index;
    return 4000 + offset * 200 - index * 50;
  });

  return (
    <div className="space-y-5 pb-32">
      <div>
        <p className="text-sm text-gray-500">数据统计</p>
        <h1 className="text-2xl font-semibold text-slate-900">资金概览</h1>
      </div>
      <div className="space-y-4">
        <Card>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-medium text-gray-500">月支出占比</h2>
              <Doughnut
                data={{
                  labels: categoryLabels,
                  datasets: [{
                    data: categoryValues,
                    backgroundColor: categoryColors,
                    borderWidth: 0
                  }]
                }}
                options={{ plugins: { legend: { position: "bottom" } } }}
              />
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">资产趋势</h2>
              <Line
                data={{
                  labels: monthLabels,
                  datasets: [{
                    label: "资产变化",
                    data: trend,
                    borderColor: "#22c55e",
                    backgroundColor: "rgba(34, 197, 94, 0.2)",
                    tension: 0.35,
                    fill: true,
                    pointRadius: 4
                  }]
                }}
                options={{ plugins: { legend: { display: false } }, responsive: true }}
              />
            </div>
          </div>
        </Card>
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">分类统计</h2>
            <span className="text-sm text-gray-500">总支出 {formatCurrency(totalExpense)}</span>
          </div>
          <div className="space-y-3">
            {categoryLabels.length > 0 ? (
              categoryLabels.map((label, index) => (
                <div key={label} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white/90 p-4">
                  <div className="flex items-center gap-3">
                    <span style={{ backgroundColor: categoryColors[index % categoryColors.length] }} className="h-3.5 w-3.5 rounded-full" />
                    <span className="font-medium text-slate-900">{label}</span>
                  </div>
                  <span className="text-sm text-slate-700">{formatCurrency(categoryMap[label])}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">暂无支出分类记录。</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
