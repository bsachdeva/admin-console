"use client";
import Link from "next/link";

export function NavBar() {
  return (
    <nav className="navbar">
      <div>Admin Console</div>
      <div>
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/users">Users</Link>
      </div>
    </nav>
  );
}
