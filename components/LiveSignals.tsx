"use client";

import { useEffect, useState } from "react";

export default function LiveSignals() {
  const [data, setData] = useState({
    youtube: 0,
    twitter: 0,
  });

  const fetchData = async () => {
    try {
      const res = await fetch("/api/live");
      const d = await res.json();
      setData(d);
    } catch (err) {
      console.error("Live fetch error:", err);
    }
  };

  useEffect(() => {
    fetchData();

    // 🔥 AUTO REFRESH EVERY 30s
    const interval = setInterval(fetchData, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold">Live Signals</h2>

      <div className="mt-8 flex justify-center gap-10">
        <div>
          <p className="text-2xl font-bold">{data.youtube}</p>
          <p className="text-gray-400">YouTube</p>
        </div>

        <div>
          <p className="text-2xl font-bold">{data.twitter}</p>
          <p className="text-gray-400">Twitter/X</p>
        </div>
      </div>
    </section>
  );
}
