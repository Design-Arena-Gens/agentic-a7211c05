"use client";

import { DateTime } from "luxon";
import { useEffect, useState } from "react";

export function useCurrentTime(intervalMs = 1000) {
  const [now, setNow] = useState(() => DateTime.now());

  useEffect(() => {
    const tick = () => setNow(DateTime.now());
    const timer = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs]);

  return now;
}
