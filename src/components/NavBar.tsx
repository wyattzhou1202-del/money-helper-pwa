interface NavBarProps {
  active: string;
  onChange: (key: string) => void;
}

const items = [
  { key: "dashboard", label: "首页" },
  { key: "add", label: "记一笔" },
  { key: "reports", label: "统计" },
  { key: "invest", label: "定投" },
  { key: "settings", label: "设置" }
];

export function NavBar({ active, onChange }: NavBarProps) {
  return (
    <nav className="fixed bottom-4 left-1/2 z-20 w-[92%] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white/95 px-3 py-2 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between">
        {items.map((item) => {
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              className={`flex h-11 w-full flex-col items-center justify-center rounded-2xl transition ${
                isActive ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
