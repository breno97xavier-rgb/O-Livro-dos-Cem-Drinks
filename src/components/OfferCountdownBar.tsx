import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

const brasilia = new Intl.DateTimeFormat("en-GB", {
  timeZone: "America/Sao_Paulo",
  hourCycle: "h23",
  hour: "2-digit", minute: "2-digit", second: "2-digit"
});

function countdown() {
  const [h, m, s] = brasilia.format(new Date()).split(":").map(Number);
  const remaining = 86400 - (h * 3600 + m * 60 + s);
  return [Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60]
    .map(value => String(value).padStart(2, "0")).join(":");
}

export default function OfferCountdownBar() {
  const [time, setTime] = useState(countdown);
  useEffect(() => {
    let timer: number;
    function sync() {
      window.clearTimeout(timer);
      setTime(countdown());
      timer = window.setTimeout(sync, 1000 - Date.now() % 1000);
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
    };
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
        className="max-w-7xl w-full mx-auto flex items-center justify-center gap-2 sm:gap-3 text-marfim-light font-sans-alt text-[11px] sm:text-xs whitespace-nowrap"
      >
        <span className="inline-flex items-center gap-1.5 tracking-normal sm:tracking-wide font-medium">
          <Clock className="w-3.5 h-3.5 text-gold-light shrink-0" />
          <span>Oferta válida até às 23h59</span>
        </span>

        <span
          role="timer" aria-live="off"
          className="inline-flex items-center gap-1 bg-black/50 border border-gold/40 text-gold-light font-mono font-semibold text-[11px] sm:text-xs px-2 py-0.5 rounded tabular-nums tracking-wider"
        >
          {time}
        </span>
      </a>
    </div>
  );
}
