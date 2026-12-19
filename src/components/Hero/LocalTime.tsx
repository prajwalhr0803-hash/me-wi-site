"use client";

// Local time in Bengaluru. Fills in after mount so the server markup
// stays deterministic, and ticks once a minute.
import { useEffect, useState } from "react";

export function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(`${format()} IST`);
    const id = window.setInterval(() => setTime(`${format()} IST`), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time}</span>;
}
