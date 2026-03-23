"use client";

import { useEffect, useState } from "react";

export default function Admin() {
  const [users, setUsers] = useState<any[]>([]);

  const fetchUsers = async () => {
    const res = await fetch("/api/admin");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold mb-6">
        Visionaire Admin Control Center
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-700 text-sm">
          <thead className="bg-white/10">
            <tr>
              <th className="p-2">Email</th>
              <th className="p-2">Stage</th>
              <th className="p-2">Created</th>
              <th className="p-2">Last Email</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-gray-700">
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.stage || "day0"}</td>

                <td className="p-2">
                  {u.createdAt
                    ? new Date(u.createdAt).toLocaleString()
                    : "-"}
                </td>

                <td className="p-2">
                  {u.lastEmailSent
                    ? new Date(u.lastEmailSent).toLocaleString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
