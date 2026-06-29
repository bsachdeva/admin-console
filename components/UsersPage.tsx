"use client";
import { useEffect, useState } from "react";
import { NavBar } from "@/components/NavBar";
import type { User } from "@/types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch(`${apiUrl}/api/users`)
      .then((res) => res.json())
      .then((data) => setUsers(data.users || []));
  }, []);

  return (
    <main>
      <NavBar />
      <div className="container">
        <h1>User Management</h1>
        <div className="grid">
          {users.map((user) => (
            <div key={user._id} className="card">
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <p>{user.role}</p>
              <p>{user.isActive ? "Active" : "Inactive"}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
