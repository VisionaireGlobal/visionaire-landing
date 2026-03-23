"use client";

import { useState } from "react";
import GlassCard from "@/components/GlassCard";
import LiveSignals from "@/components/LiveSignals";

export default function Home() {
  const [email, setEmail] = useState("");

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-10 p-6">

      {/* HERO */}
      <h1 className="text-5xl font-bold text-center">
        Visionaire Global
      </h1>

      <p className="text-gray-400 text-center max-w-xl">
        Engineering the Future — AI, Biotech, Space
      </p>

      {/* WAITLIST (GLASS) */}
      <GlassCard>
        <div className="flex flex-col items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded w-80 text-black outline-none"
          />

          <button className="bg-white text-black px-6 py-2 rounded">
            Join Waitlist
          </button>
        </div>
      </GlassCard>

      {/* DIVISIONS (GLASS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">

        <GlassCard>
          <h3 className="text-xl font-bold">AI Systems</h3>
          <p className="text-gray-400 text-sm">
            VisionaireGPT-X & automation layer
          </p>
        </GlassCard>

        <GlassCard>
          <h3 className="text-xl font-bold">Biotech</h3>
          <p className="text-gray-400 text-sm">
            Regenerative medicine & longevity
          </p>
        </GlassCard>

        <GlassCard>
          <h3 className="text-xl font-bold">Space</h3>
          <p className="text-gray-400 text-sm">
            Civilization expansion & robotics
          </p>
        </GlassCard>

      </div>

      {/* LIVE SIGNALS */}
      <LiveSignals />

    </main>
  );
}
