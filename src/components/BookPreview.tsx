import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import Ornamento from "./Ornamento";
import "./amostras.css";

interface PageSample {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  description: string;
  badge: string;
  pageNumber: string;
}

const samples: PageSample[] = [
  { id: "sumario", title: "Sumário", subtitle: "Visão geral da obra", imageUrl: "/assets/amostra_sumario.png", description: "Conheça os oito capítulos, organizados por famílias de destilados, e os conteúdos de consulta que completam o livro.", badge: "Organização", pageNumber: "4" },
  { id: "abertura-gin", title: "Abertura do capítulo Gin", subtitle: "Identidade visual dos capítulos", imageUrl: "/assets/amostra_abertura_gin.png", description: "Cada capítulo começa com uma abertura própria e apresenta os coquetéis que serão explorados ao longo da seção.", badge: "Capítulo", pageNumber: "9" },
  { id: "receita-negroni", title: "Negroni", subtitle: "Receita ilustrada", imageUrl: "/assets/amostra_receita_negroni.png", description: "Uma ficha completa com ilustração do drink, ingredientes, medidas, modo de preparo e nota do bartender.", badge: "Receita", pageNumber: "10" },
  { id: "dossie-negroni", title: "Dossiê do Negroni", subtitle: "História e referências", imageUrl: "/assets/amostra_dossie_negroni.png", description: "Além da receita, o livro aprofunda a história, o perfil sensorial, as curiosidades, as variações e as harmonizações.", badge: "Dossiê", pageNumber: "11" },
  { id: "aperol-spritz", title: "Aperol Spritz", subtitle: "Outra receita ilustrada", imageUrl: "/assets/amostra_receita_aperol_spritz.png", description: "Veja outra ficha real do livro, com a apresentação visual do coquetel, proporções e instruções de preparo.", badge: "Receita", pageNumber: "191" }
];


export default function BookPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const current = samples[index];

  function select(n: number) {
    setIndex((n + samples.length) % samples.length);
    setZoom(false);
    dialog.current?.scrollTo(0, 0);
  }

  return <section id="amostras-por-dentro" className="book-tour">
    <div className="text-center px-5">
      <p className="text-xs font-sans-alt tracking-[0.32em] uppercase text-gold">Por dentro do livro</p>
      <h2 className="font-serif-display text-4xl md:text-5xl mt-3 mb-4">Veja as páginas por dentro</h2>
      <Ornamento width="w-28"/>
      <p className="mt-5 text-marfim/80 text-sm">Selecione uma página para ampliar e ler no seu ritmo.</p>
      <button className="pause-tour" onClick={() => setPaused(!paused)}>
        {paused ? <Play size={15}/> : <Pause size={15}/>}
        {paused ? "Retomar movimento" : "Pausar movimento"}
      </button>
    </div>
    <div className="page-wall" data-paused={paused}>
      {[0, 1].map(row => <div className="page-lane" key={row}>
        <div className="page-loop">
          {[0,1,2].map(copy => <div key={copy} className="page-run" aria-hidden={row !== 0 || copy !== 0}>
            {samples.map((_,i) => {
              const n = (i + row * 2) % samples.length;
              const page = samples[n];
              return <button key={page.id} tabIndex={-1} aria-label={"Ampliar " + page.title}
                onClick={() => { select(n); dialog.current?.showModal(); }}>
                <img loading="lazy" draggable="false" alt={page.title} src={page.imageUrl}/>
                <ZoomIn size={30}/>
              </button>
            })}
          </div>)}
        </div>
      </div>)}
    </div>
    <div className="text-center mt-8 flex justify-center flex-wrap gap-4 items-center">
      <button className="read-page" onClick={() => {select(0);dialog.current?.showModal()}}>Ler as cinco amostras</button>
      <a href="#oferta" className="text-gold text-sm underline underline-offset-4">Quero meu exemplar</a>
    </div>
    <dialog ref={dialog} aria-label="Páginas do livro" onKeyDown={e => {
      if(e.key==="ArrowRight")select(index+1);
      if(e.key==="ArrowLeft")select(index-1);
    }}>
      <div className="reader-bar">
        <button aria-label="Anterior" onClick={()=>select(index-1)}><ChevronLeft/></button>
        <span aria-live="polite">{index+1} / 5</span>
        <button aria-label="Próxima" onClick={()=>select(index+1)}><ChevronRight/></button>
        <button aria-label={zoom?"Reduzir":"Ampliar"} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut/>:<ZoomIn/>}</button>
        <button aria-label="Fechar" onClick={()=>dialog.current?.close()}><X/></button>
      </div>
      <button className="reader-image" data-zoom={zoom} onClick={()=>setZoom(!zoom)}>
        <img src={current.imageUrl} alt={current.title}/>
      </button>
      <div className="p-5 text-sm"><strong className="text-gold-light">{current.title} · pág. {current.pageNumber}</strong>
        <p className="mt-2">{current.description}</p>
        <a className="inline-block mt-4 text-gold underline" href="#oferta" onClick={()=>dialog.current?.close()}>Ver ofertas</a>
      </div>
    </dialog>
  </section>
}
