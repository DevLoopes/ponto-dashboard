interface Props {
  title: string;
  description: string;
  color: "red" | "yellow" | "green";
  progress: number;
}

export function InsightCard({ title, description, color, progress }: Props) {
  const bar =
    color === "red" ? "bg-red-500" : color === "yellow" ? "bg-yellow-400" : "bg-green-400";

  return (
    <div className="bg-[#1F232B] rounded-xl p-4 border border-[#2A2F38] shadow-deep">
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <p className="text-xs text-gray-400 mt-1">{description}</p>
      <div className="w-full h-2 bg-[#2B2F38] rounded-full mt-3">
        <div className={`h-2 rounded-full ${bar}`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
