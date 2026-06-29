"use client";

export function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="card">
      <h3>{label}</h3>
      <p>{value}</p>
    </div>
  );
}
