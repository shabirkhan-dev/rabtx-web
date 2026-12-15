"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  hour: "numeric",
  minute: "2-digit",
});

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let timer: number;
    function tick() {
      setTime(formatter.format(new Date()));
      timer = window.setTimeout(tick, 60000 - (Date.now() % 60000));
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return <span className="font-mono text-[11px] tabular-nums">{time}</span>;
}
