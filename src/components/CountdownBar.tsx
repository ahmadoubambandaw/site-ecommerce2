"use client";

import { useEffect, useState } from "react";

const DURATION = 1000 * 60 * 60 * 6;

const pad = (value: number) => value.toString().padStart(2, "0");

function parts(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    hours: pad(Math.floor(total / 3600)),
    minutes: pad(Math.floor((total % 3600) / 60)),
    seconds: pad(total % 60),
  };
}

export default function CountdownBar({
  label = "Full Look · Less Effort · 60% Off",
}: {
  label?: string;
}) {
  const [remaining, setRemaining] = useState(DURATION);

  useEffect(() => {
    const end = Date.now() + DURATION;
    const timer = setInterval(() => setRemaining(end - Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { hours, minutes, seconds } = parts(remaining);

  return (
    <div className="bg-brand text-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-2 text-[13px] font-semibold">
        <span className="tracking-wide">{label}</span>
        <span className="flex items-center gap-1">
          {[hours, minutes, seconds].map((value, index) => (
            <span key={index} className="flex items-center gap-1">
              <span className="min-w-[30px] rounded bg-white px-1.5 py-0.5 text-center text-[13px] font-bold tabular-nums text-ink">
                {value}
              </span>
              {index < 2 && <span className="font-bold">:</span>}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
