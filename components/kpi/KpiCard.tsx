interface Props {
  title: string;
  value: string;
  color: "red" | "blue" | "green" | "gray";
  subtitle?: string;
  onClick?: () => void;
}

export function KpiCard({ title, value, color, subtitle, onClick }: Props) {
  const map = {
    red: "bg-red-500",
    blue: "bg-blue-500",
    green: "bg-green-500",
    gray: "bg-gray-500",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-[#1F232B] rounded-xl p-4 flex gap-4 text-left hover:-translate-y-1 transition shadow-deep"
    >
      <div className={`w-3 h-3 mt-2 rounded-full ${map[color]}`} />
      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-xl font-semibold text-white">{value}</p>
        {subtitle ? <p className="text-xs text-gray-500 mt-1">{subtitle}</p> : null}
      </div>
    </button>
  );
}
