"use client";

import { useEffect, useState } from "react";

export default function SystemStatus() {
  const [nodes, setNodes] = useState(0);

  useEffect(() => {
    // 🔥 simulate dynamic system state (replace later with real infra)
    setNodes(Math.floor(Math.random() * 10) + 10);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 text-xs bg-black/70 backdrop-blur p-3 rounded border border-white/10">
      <p>System: <span className="text-green-400">Online</span></p>
      <p>Nodes: {nodes} Active</p>
      <p>AI: <span className="text-green-400">Operational</span></p>
    </div>
  );
}
