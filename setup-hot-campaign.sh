#!/usr/bin/env bash

echo "== Adding Hot Campaign Button =="

cat > app/dashboard/page.tsx << 'EOC'
"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);

  const fetchData = async () => {
    const res = await fetch("/api/analytics");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-3xl mb-6 font-bold">
        Visionaire Intelligence Dashboard
      </h1>

      {/* 🔥 HOT CAMPAIGN BUTTON */}
      <button
        className="bg-red-600 px-4 py-2 rounded mb-6"
        onClick={async () => {
          await fetch("/api/hot-campaign");
          alert("Hot campaign triggered 🚀");
        }}
      >
        Trigger Hot Campaign
      </button>

      <div className="bg-gray-900 rounded overflow-hidden">
        <table className="w-full text-sm">

          <thead className="bg-gray-800">
            <tr>
              <th className="p-3">Email</th>
              <th className="p-3">Stage</th>
              <th className="p-3">Score</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {data.users.map((user: any) => (
              <tr key={user.id} className="border-b border-gray-800">

                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.stage}</td>
                <td className="p-3 font-bold">{user.score}</td>

                <td className="p-3">
                  {user.status === "hot" && (
                    <span className="text-red-400">🔥 HOT</span>
                  )}
                  {user.status === "warm" && (
                    <span className="text-yellow-400">⚡ WARM</span>
                  )}
                  {user.status === "cold" && (
                    <span className="text-gray-400">❄️ COLD</span>
                  )}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}
EOC

echo "== Adding Vercel Cron Config =="

cat > vercel.json << 'EOC'
{
  "crons": [
    {
      "path": "/api/hot-campaign",
      "schedule": "0 9 * * *"
    }
  ]
}
EOC

echo "== DONE =="
echo "Next step:"
echo "1. npm run dev"
echo "2. npx vercel --prod"
