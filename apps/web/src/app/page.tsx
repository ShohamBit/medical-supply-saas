export default async function Home() {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
  const res = await fetch(`${base}/health`, { cache: "no-store" });
  const data = await res.json();

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>Medical Supply Inventory</h1>
      <p>API health: <b>{data.status}</b></p>
      <p>Next: Items, Locations, Stock Ledger.</p>
    </main>
  );
}
