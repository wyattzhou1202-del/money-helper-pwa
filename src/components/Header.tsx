interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="mb-5 flex items-end justify-between gap-3">
      <div>
        <p className="text-sm text-gray-500">个人存钱与资金管理</p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
      </div>
      {subtitle ? <span className="text-sm text-green-600">{subtitle}</span> : null}
    </div>
  );
}
