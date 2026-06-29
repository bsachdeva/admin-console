import Link from "next/link";

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <div>Admin Console</div>
        <div>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/users">Users</Link>
        </div>
      </nav>
      <div className="container">
        <section className="card">
          <h1>Admin Console</h1>
          <p>Manage users and monitor system metrics in a secure dashboard.</p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <Link href="/dashboard" className="button">View Dashboard</Link>
            <Link href="/users" className="button secondary">Manage Users</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
