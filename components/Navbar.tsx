"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-6 py-4 bg-black/50 backdrop-blur border-b border-white/10">
      <h1 className="font-bold">Visionaire</h1>

      <div className="flex gap-6 text-sm">
        <Link href="/">Home</Link>
        <Link href="/labs">Labs</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/investors">Investors</Link>
      </div>
    </nav>
  );
}
