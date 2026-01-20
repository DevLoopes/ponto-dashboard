export async function getDashboardData() {
  const res = await fetch("http://localhost:8000/dashboard");
  if (!res.ok) {
    throw new Error("Falha ao carregar dados");
  }
  return res.json();
}
