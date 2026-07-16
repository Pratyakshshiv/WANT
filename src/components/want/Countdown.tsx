import { useEffect, useState } from "react";

// Target: March 1, 2026 (First Drop)
const TARGET = new Date("2026-03-01T00:00:00Z").getTime();

function getParts() {
  const diff = Math.max(0, TARGET - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

type Props = {
  variant?: "light" | "dark";
};

export function Countdown({ variant = "light" }: Props) {
  const [parts, setParts] = useState(getParts);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setParts(getParts()), 1000);
    return () => clearInterval(id);
  }, []);

  const items: Array<[string, number]> = [
    ["Days", parts.days],
    ["Hrs", parts.hours],
    ["Min", parts.minutes],
    ["Sec", parts.seconds],
  ];

  const isDark = variant === "dark";
  const borderCls = isDark ? "border-white/15" : "border-border";
  const labelCls = isDark ? "text-white/50" : "text-muted-foreground";

  return (
    <div className="grid grid-cols-4 gap-3 md:gap-5">
      {items.map(([label, value]) => (
        <div
          key={label}
          className={`flex flex-col items-center justify-center border ${borderCls} px-2 py-5 md:py-7`}
        >
          <div className="font-display text-4xl md:text-6xl font-bold tabular-nums leading-none">
            {mounted ? String(value).padStart(2, "0") : "--"}
          </div>
          <div className={`text-eyebrow mt-3 ${labelCls}`}>{label}</div>
        </div>
      ))}
    </div>
  );
}
