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
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return <div className="text-white p-10">Loading...</div>;

  return (
    <main className="min-h-screen bg-black text-white p-6">

      <h1 className="text-3xl font-bold mb-6">🚀 Visionaire Control Panel</h1>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-900 p-4 rounded">
          <h2>Total Users</h2>
          <p className="text-2xl">{data.total}</p>
        </div>

        <div className="bg-green-900 p-4 rounded">
          <h2>Premium</h2>
          <p className="text-2xl">{data.premium}</p>
        </div>

        <div className="bg-red-900 p-4 rounded">
          <h2>Free</h2>
          <p className="text-2xl">{data.free}</p>
        </div>

        <div className="bg-yellow-900 p-4 rounded">
          <h2>Revenue</h2>
          <p className="text-2xl">₹{data.revenue}</p>
        </div>
      </div>

      {/* PAYMENTS */}
      <h2 className="text-xl mb-4">💰 Payments</h2>

      <table className="w-full text-sm border border-gray-800 mb-8">
        <thead>
          <tr className="bg-gray-800">
            <th className="p-2">Email</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Date</th>
          </tr>
        </thead>

        <tbody>
          {data.payments.map((p: any, i: number) => (
            <tr key={i} className="border-b border-gray-800">
              <td className="p-2">{p.email}</td>
              <td className="p-2">₹{p.amount}</td>
              <td className="p-2">{new Date(p.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* USERS */}
      <h2 className="text-xl mb-4">📋 Users</h2>

      <table className="w-full text-sm border border-gray-800">
        <thead>
          <tr className="bg-gray-800">
            <th className="p-2">Email</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {data.users.map((u: any, i: number) => (
            <tr key={i} className="border-b border-gray-800">
              <td className="p-2">{u.email}</td>
              <td className="p-2">
                {u.premium ? "✅ Premium" : "Free"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </main>
  );
}
