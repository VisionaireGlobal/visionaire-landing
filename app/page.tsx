"use client";

import { useState } from "react";
import LiveSignals from "@/components/LiveSignals";
import GlobeWrapper from "@/components/GlobeWrapper";

export default function Home() {
  const [email, setEmail] = useState("");
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        <button
          onClick={() => setEntered(true)}
          className="border px-6 py-3 rounded"
        >
          Enter Visionaire System
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-10 p-6">

      <h1 className="text-5xl font-bold text-center">
        Visionaire Global
      </h1>

      <GlobeWrapper />

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-3 text-black rounded"
      />

      <button
        onClick={async () => {
          await fetch("/api/waitlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
        }}
        className="bg-white text-black px-6 py-2 rounded"
      >
        Join Waitlist
      </button>

      <LiveSignals />

    </main>
  );
}
