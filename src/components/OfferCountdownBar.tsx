import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface RemainingTime {
  hours: string;
  minutes: string;
  seconds: string;
}

function getRemainingUntilEndOfDay(): RemainingTime {
  const now = new Date();
  const target = new Date(now);
  target.setHours(23, 59, 59, 999);

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);

  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return { hours, minutes, seconds };
}

export default function OfferCountdownBar() {
  const [remaining, setRemaining] = useState<RemainingTime>(getRemainingUntilEndOfDay);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemaining(getRemainingUntilEndOfDay());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      id="offer-countdown-bar"
      role="region"
      aria-label="Cronômetro da oferta"
      className="fixed top-0 left-0 right-0 z-[60] h-10 bg-gradient-to-r from-[#2B0B0C] via-[#5C1A1B] to-[#2B0B0C] border-b border-gold/40 px-3 flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
    >
      <a
        href="#oferta"
        className="max-w-7xl w-full mx-auto flex items-center justify-center gap-2 sm:gap-3 text-marfim-light font-sans-alt text-[10px] sm:text-xs whitespace-nowrap"
      >
        <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.12em] sm:tracking-[0.16em] font-medium">
          <Clock className="w-3.5 h-3.5 text-gold-light shrink-0" />
          <span className="hidden sm:inline">Oferta válida somente hoje até as 23h59</span>
          <span className="sm:hidden">Oferta até as 23h59</span>
        </span>

        <span
          aria-live="off"
          className="inline-flex items-center gap-1 bg-black/50 border border-gold/40 text-gold-light font-mono font-semibold text-[11px] sm:text-xs px-2 py-0.5 rounded tabular-nums tracking-wider"
        >
          <span>{remaining.hours}</span>
          <span className="text-gold/60">:</span>
          <span>{remaining.minutes}</span>
          <span className="text-gold/60">:</span>
          <span>{remaining.seconds}</span>
        </span>
      </a>
    </div>
  );
}
