const items = ["overview", "hours", "clock", "lunch", "report"];

export default function Sidebar() {
  return (
    <aside className="w-16 bg-[#1F232B] flex flex-col items-center py-6 gap-6">
      {items.map((item, index) => (
        <div
          key={item}
          className={`w-3 h-3 rounded-full ${
            index === 0 ? "bg-red-500" : "bg-gray-600"
          }`}
        />
      ))}
    </aside>
  );
}
