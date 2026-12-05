"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  hour12: false,
  minute: "2-digit",
  timeZone: "Europe/Lisbon",
});

export function LocalTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 15000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="font-mono text-[10.5px] tabular-nums text-muted">
      Portugal {time}
    </span>
  );
}
