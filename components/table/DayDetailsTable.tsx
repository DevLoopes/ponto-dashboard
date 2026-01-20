const rows = [
  { date: "15/01", entrada: "07:52", saida: "17:20", saldo: "+22m", status: "green" },
  { date: "16/01", entrada: "08:12", saida: "17:05", saldo: "-8m", status: "yellow" },
  { date: "17/01", entrada: "08:28", saida: "17:00", saldo: "-30m", status: "red" },
  { date: "18/01", entrada: "07:55", saida: "17:40", saldo: "+35m", status: "green" },
];

export function DayDetailsTable() {
  return (
    <table className="w-full text-sm">
      <thead className="text-gray-400">
        <tr>
          <th className="py-2 text-left">Data</th>
          <th className="py-2 text-left">Entrada</th>
          <th className="py-2 text-left">Saida</th>
          <th className="py-2 text-left">Saldo</th>
          <th className="py-2 text-left">Status</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.date} className="hover:bg-[#2B2F38] transition">
            <td className="py-2">{row.date}</td>
            <td className="py-2">{row.entrada}</td>
            <td className="py-2">{row.saida}</td>
            <td className={`py-2 ${row.saldo.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
              {row.saldo}
            </td>
            <td className="py-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  row.status === "green"
                    ? "bg-green-400"
                    : row.status === "yellow"
                    ? "bg-yellow-400"
                    : "bg-red-500"
                }`}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
