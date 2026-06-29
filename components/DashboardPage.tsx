"use client";
import { useEffect, useState } from "react";
import { NavBar } from "@/components/NavBar";
import type { AdminStats } from "@/types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function DashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    fetch(`${apiUrl}/api/stats`)
      .then((res) => res.json())
      .then((data) => setStats(data.stats || null));
  }, []);

  return (
    <main>
      <NavBar />
      <div className="container">
        <h1>Admin Dashboard</h1>
        <div className="grid">
          {stats ? (
            [
              { label: "Active Users", value: stats.activeUsers },
              { label: "Pending Approvals", value: stats.pendingApprovals },
              { label: "System Load", value: stats.systemLoad },
            ].map((item) => (
              <div key={item.label} className="card">
                <h2>{item.label}</h2>
                <p>{item.value}</p>
              </div>
            ))
          ) : (
            <p>Loading metrics...</p>
          )}
        </div>
      </div>
    </main>
  );
}
