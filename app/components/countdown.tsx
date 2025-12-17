"use client";

import { useEffect, useMemo, useState } from "react";

function getNextWednesday(): Date {
  const now = new Date();
  const day = now.getDay();
  const diff = (3 + 7 - day) % 7 || 7;
  const next = new Date(now);
  next.setDate(now.getDate() + diff);
  next.setHours(9, 0, 0, 0);
  return next;
}

export default function Countdown() {
  const target = useMemo(() => getNextWednesday().getTime(), []);
  const [remaining, setRemaining] = useState(target - Date.now());
  const [mounted, isMounted] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setRemaining(target - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);

  useEffect(() => {
    isMounted(true)
  }, [])

  if (!mounted) return null

  if (remaining <= 0) {
    return (
      <div className="text-center text-lg sm:text-2xl font-semibold tracking-tight text-gray-900">
        We are live.
      </div>
    );
  }

  const time = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining / 3600000) % 24),
    minutes: Math.floor((remaining / 60000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  };

  return (
    <div className="bg-white border border-purple-800 rounded-lg shadow-lg p-4 sm:p-6 w-full">
      {/* Fully stretched grid */}
      <div className="grid grid-cols-4 sm:grid-cols-4 gap-8 sm:gap-8 text-sm sm:text-base w-full">
        {Object.entries(time).map(([label, value]) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center rounded p-2 w-full"
          >
            <span className="text-xl sm:text-2xl font-semibold tabular-nums">
              {value.toString().padStart(2, "0")}
            </span>
            <span className="uppercase text-[8px] font-medium sm:text-xs tracking-widest mt-1">
              {label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-2 sm:mt-4 text-xs sm:text-sm text-gray-900 font-bold text-center">
        Coming Soon!
      </p>
    </div>
  );
}
