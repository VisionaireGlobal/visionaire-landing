"use client";

import { useEffect } from "react";

export default function Tracker() {
  useEffect(() => {
    console.log("🚀 User entered Visionaire ecosystem");

    // 🔥 FUTURE: Google Analytics
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "page_view", {
        page_title: document.title,
        page_location: window.location.href,
      });
    }

    // 🔥 FUTURE: CRM Hook (Zoho / custom)
    fetch("/api/track", {
      method: "POST",
      body: JSON.stringify({
        event: "page_visit",
        url: window.location.href,
        timestamp: new Date(),
      }),
    }).catch(() => {});

  }, []);

  return null;
}
