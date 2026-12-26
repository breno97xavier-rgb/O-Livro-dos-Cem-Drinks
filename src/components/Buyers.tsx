import { useEffect, useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import "./buyers.css";

// Somente nomes autorizados para a coleção completa.
const buyers = [
  "Nemias Eikhoff", "Williams Alves", "Luiz Rafael", "Hugo Vieira",
  "Ricardo Valle", "William Nolasco", "Júnior Veloso", "Claudineia Carneval",
  "Claymar Rodrigues", "Paulo Barbosa", "Samara Werneck", "Thiago Maciel",
  "Gabriel Lacerda", "Alexsandro Ribas", "Carina Menezes", "Darlan Brites",
  "Jean Bortolato", "Douglas Moura", "Paulo Roberto"
];
const firstDelay = 5000;
const interval = 7500;

function chime(ctx: AudioContext) {
  for (const [hz, delay] of [[784,0],[1175,0.115]]) {
    const tone = ctx.createOscillator(), gain = ctx.createGain();
    const t = ctx.currentTime + 0.1 + delay;
    tone.frequency.value = hz;
    gain.gain.setValueAtTime(0.0001,t);
    gain.gain.exponentialRampToValueAtTime(0.105,t+0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+0.44);
    tone.connect(gain).connect(ctx.destination);
    tone.start(t);
    tone.stop(t+0.46);
  }
}

export default function Buyers() {
  const [name,setName] = useState("");
  const [closed,setClosed] = useState(false);
  useEffect(() => {
    if (closed) return;
    const queue = buyers.slice();
    let audio: AudioContext | undefined;
    function prepareAudio() {
      try {
        audio ??= new AudioContext();
        if (audio.state !== "running") void audio.resume().catch(() => {});
      } catch { /* O aviso visual continua disponível sem Web Audio. */ }
    }
    const gestures = ["pointerdown", "touchend", "keydown", "click"];
    for (const event of gestures) window.addEventListener(event, prepareAudio, true);
    let hide: number;
    let timer: number;
    function next() {
      if (!queue.length) return;
      timer = window.setTimeout(next, interval);
      if (document.hidden || document.querySelector("dialog[open]")) return;
      const [buyer] = queue.splice(Math.floor(Math.random()*queue.length),1);
      setName(buyer);
      hide = window.setTimeout(()=>setName(""),3650);
      prepareAudio();
      // Não acumular sons bloqueados para tocar de uma vez no primeiro clique.
      if (audio?.state === "running") chime(audio);
      else if (audio) {
        const ctx = audio;
        const start = performance.now();
        ctx.resume().then(() => {
          if (performance.now() - start < 300 && ctx.state === "running" && !document.hidden) chime(ctx);
        }).catch(() => {});
      }
    }
    timer = window.setTimeout(next, firstDelay);
    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(timer);
      for (const event of gestures) window.removeEventListener(event, prepareAudio, true);
      void audio?.close();
    };
  },[closed]);

  if (!name || closed) return null;
  return <aside className="buyer-note" aria-label="Compradores da coleção">
    <span className="buyer-icon"><ShoppingBag size={23} aria-hidden="true"/></span>
    <div><small>O Livro dos Cem Drinks</small>
      <strong>{name}</strong>Adquiriu a coleção completa.
    </div>
    <button aria-label="Fechar notificações" onClick={()=>setClosed(true)}><X size={18}/></button>
  </aside>;
}
