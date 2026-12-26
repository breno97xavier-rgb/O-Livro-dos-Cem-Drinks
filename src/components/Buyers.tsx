import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, X } from "lucide-react";
import "./buyers.css";

// Somente nomes autorizados para a coleção completa.
const buyers = [
  "Nemias Eikhoff", "Williams Alves", "Luiz Rafael", "Hugo Vieira",
  "Ricardo Valle", "William Nolasco", "Júnior Veloso", "Claudineia Carneval",
  "Claymar Rodrigues", "Paulo Barbosa", "Samara Werneck", "Thiago Maciel",
  "Gabriel Lacerda", "Alexsandro Ribas", "Carina Menezes", "Darlan Brites",
  "Jean Bortolato", "Douglas Moura", "Paulo Roberto"
];
const storageKey = "colecao:avisos:v1";

function remember(value: number[]) {
  try { sessionStorage.setItem(storageKey, JSON.stringify(value)); } catch {}
}

function chime(ctx: AudioContext) {
  for (const [hz, delay] of [[784,0],[1175,0.115]]) {
    const tone = ctx.createOscillator(), gain = ctx.createGain();
    const t = ctx.currentTime + delay;
    tone.frequency.value = hz;
    gain.gain.setValueAtTime(0.0001,t);
    gain.gain.exponentialRampToValueAtTime(0.035,t+0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+0.44);
    tone.connect(gain).connect(ctx.destination);
    tone.start(t);
    tone.stop(t+0.46);
  }
}

export default function Buyers() {
  const [name,setName] = useState("");
  const [closed,setClosed] = useState(false);
  const [sound,setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const enabled = useRef(false);

  useEffect(() => {
    if (closed) return;
    let queue = buyers.map((_,i)=>i);
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) queue = JSON.parse(saved);
    } catch {}
    if (!queue.length) return;
    let hide: number;
    const tick = window.setInterval(() => {
      if (document.hidden || document.querySelector("dialog[open]")) return;
      const [id] = queue.splice(Math.floor(Math.random()*queue.length),1);
      remember(queue);
      setName(buyers[id]);
      if (enabled.current && audio.current) chime(audio.current);
      hide = window.setTimeout(()=>setName(""),3650);
      if (!queue.length) window.clearInterval(tick);
    },5000);
    return () => {
      window.clearTimeout(hide);
      window.clearInterval(tick);
      audio.current?.close();
      audio.current = null;
    };
  },[closed]);

  function toggleSound(){
    audio.current ??= new AudioContext();
    enabled.current = !enabled.current;
    setSound(enabled.current);
    if (enabled.current) {
      void audio.current.resume();
      chime(audio.current);
    }
  }
  if (!name || closed) return null;
  return <aside className="buyer-note" aria-label="Compradores da coleção">
    <img src="/assets/mockup-fornecido.png" alt="" width="46" height="61"/>
    <div><strong>{name}</strong>Já adquiriu a coleção completa.</div>
    <div>
      <button aria-label="Fechar notificações" onClick={()=>{remember([]);setClosed(true)}}><X size={17}/></button>
      <button aria-label={sound?"Silenciar":"Ativar som"} onClick={toggleSound}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>}</button>
    </div>
  </aside>;
}
