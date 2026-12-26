import { useEffect, useState, useRef } from "react";
import { Check, Gift, ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import "./colecao.css";

const books = [
  {title:"O Livro dos Cem Drinks", cover:"/assets/mockup-fornecido.png", topic:"Preparar", text:"Encontre a medida certa para cada ingrediente e siga as técnicas ilustradas de 101 clássicos."},
  {title:"A Arte da Harmonização", cover:"/colecao/harmonia.webp", topic:"Combinar", text:"Vai receber amigos e ainda falta o petisco? Compare a intensidade dos sabores e escolha o que servir com cada taça."},
  {title:"Drinks que Vendem", cover:"/colecao/vendas.webp", topic:"Vender", text:"Antes de aceitar uma encomenda, planeje as compras, calcule o custo por copo e veja quanto sobra depois das despesas."},
  {title:"Zero — 50 Drinks sem Álcool", cover:"/colecao/zero.webp", topic:"Incluir", text:"Quem prefere uma bebida sem álcool também merece um brinde especial. Explore 50 receitas, da colada de abacaxi à tônica botânica."}
];
const samples = [
  ["harmonia", [5, "O peso de cada sabor"], [10,"Amêndoas ao alecrim"], [16,"Guacamole com milho crocante"], [25,"Cogumelos na manteiga"]],
  ["vendas", [4,"Sumário"], [7,"Faturar e lucrar"], [16,"Três planos de compra"], [29,"Cuba Libre · custo por copo"]],
  ["zero", [10,"Colada de abacaxi"], [16,"Tônica botânica"], [25,"Manga com pimenta"]]
] as const;

function Book({cover}:{cover:string}) {
  return <span className="volume" aria-hidden="true">
    <img src={books[0].cover} alt="" />
    {cover!==books[0].cover && <span className="face"><img src={cover} alt="" loading="lazy" /></span>}
  </span>
}

function Shelf({count}:{count:number}) {
  return <div className={"shelf group"+count} aria-hidden="true">{books.slice(0,count).map(b=>
    <Book key={b.cover} cover={b.cover}/>)}</div>
}

function Gallery({bonus=false}) {
  const [book,setBook]=useState(bonus?2:0);
  const [index,setIndex]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const [key,...pages]=samples[book];
  const [num,label]=pages[index];
  const src="/colecao/"+key+num+".webp";
  function step(dir:number){setIndex(i=>(i+dir+pages.length)%pages.length)}
  const controls=<div className="pager">
    <button aria-label="Página anterior" onClick={()=>step(-1)}><ChevronLeft/></button>
    <span aria-live="polite">{index+1} / {pages.length}</span>
    <button aria-label="Próxima página" onClick={()=>step(1)}><ChevronRight/></button>
  </div>;
  return <div className="gallery">
    <div>
      {!bonus && <div className="booktabs">{[0,1].map(i=><button key={i} aria-pressed={book===i} onClick={()=>{setIndex(0);setBook(i)}}>{books[i+1].title}</button>)}</div>}
      {bonus && <><p className="eyebrow"><Gift size={18}/> Bônus exclusivo do combo</p><h2>Todos à mesa para o brinde.</h2>
        <div className="giftbook"><Book cover={books[3].cover}/><div><h3>{books[3].title}</h3><p>{books[3].text}</p></div></div></>}
      <div className="pagelist">{pages.map(([n,title],i)=><button key={n} aria-pressed={i===index} onClick={()=>setIndex(i)}><small>Pág. {n}</small>{title}</button>)}</div>
      {controls}
      {bonus && <a className="buy" href="#oferta">Quero garantir meu bônus</a>}
    </div>
    <button className="sheet" onClick={()=>dialog.current?.showModal()}><img loading="lazy" src={src} alt={label}/><span><ZoomIn size={17}/> Ampliar página {num}</span></button>
    <dialog ref={dialog} aria-label="Página ampliada" onKeyDown={e=>{if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)}}>
      <header>{controls}<button aria-label="Fechar" onClick={()=>dialog.current?.close()}><X/></button></header>
      <img key={src} loading="lazy" src={src} alt={label}/>
    </dialog>
  </div>
}

export function Colecao(){
  return <div className="collection">
    <section className="glow" id="colecao"><div className="wrap">
      <div className="intro"><div><p className="eyebrow">Coleção completa de coquetelaria</p>
      <h2>Depois do primeiro drink, <em>o que servir?</em></h2>
      <p>Um Negroni para abrir a noite. Um petisco para acompanhar. E se alguém pedir um orçamento para a próxima festa? Os três livros da coleção acompanham você da primeira receita ao cálculo do preço por copo.</p>
      <a href="#oferta" className="buy">Quero a coleção completa</a></div><Shelf count={3}/></div>
      <div className="volumes">{books.slice(0,3).map((b,i)=><article key={b.title}><Book cover={b.cover}/><p className="eyebrow">0{i+1} · {b.topic}</p><h3>{b.title}</h3><p>{b.text}</p></article>)}</div>
    </div></section>
    <section><div className="wrap"><div className="center"><p className="eyebrow">Amostras da coleção</p><h2>Conheça os livros por dentro</h2></div><Gallery/></div></section>
    <section className="olive"><div className="wrap"><Gallery bonus/></div></section>
  </div>
}

function burst(layer: HTMLElement, y: number) {
  const colors = ["#ffd166","#f4bc52","#fff0ba","#ff7668","#5bd6bd","#c397ff"];
  const count = window.innerWidth < 640 ? 38 : 64;
  
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? 1 : -1;
    const paper = document.createElement("i");
    const distance = side * (14 + Math.random() * 54);
    const lift = Math.min(y - 70, innerHeight * (.14 + Math.random() * .30));
    paper.style.cssText = `position:absolute;top:${y}px;left:${side === 1 ? 0 : 100}%;width:7px;height:12px;border-radius:1px;background:${colors[Math.floor(Math.random()*colors.length)]}`;
    layer.append(paper);
    const frames = Array.from({length: 25}, (_, j) => {
      const t = j / 24;
      const x = distance * (1 - (1-t)**3) + 1.5 * Math.sin(14*t+i);
      const dy = lift * (5.5*t*t - 4.6*t) + 190*t*t;
      return {
        transform: `translate(${x}vw,${dy}px) rotate(${i*47+side*t*650}deg) rotateX(${i*31+1080*t}deg)`,
        opacity: Math.min(1,(1-t)*4)
      };
    });
    paper.animate(frames,{duration:1400+Math.random()*650,delay:Math.random()*130,fill:"both"})
      .onfinish = () => { paper.remove(); if (!layer.childElementCount) layer.remove(); };
  }
}

const deadlineKey = "drinks:combo-3990:v1";
const promoUrl = "https://pay.wiapy.com/6b2fd959c6d384fb90415e4b";
const basicUrl = "https://pay.wiapy.com/5nFt5iAoDz";

function useComboOffer() {
  const modal = useRef<HTMLDialogElement>(null);
  const deadline = useRef(0);
  const [seconds, setSeconds] = useState(300);
  const [fromBasic, setFromBasic] = useState(false);
  const [open, setOpen] = useState(false);

  function show(basic: boolean) {
    const dialog = modal.current;
    if (!dialog || document.querySelector("dialog[open]") || document.hidden) return false;
    if (!deadline.current) {
      try { deadline.current = Number(sessionStorage.getItem(deadlineKey)) || 0; } catch {}
    }
    if (deadline.current && Date.now() >= deadline.current) return false;
    if (!dialog.showModal) return false;
    dialog.showModal();
    dialog.scrollTop = 0;
    if (!deadline.current) {
      deadline.current = Date.now() + 300000;
      try { sessionStorage.setItem(deadlineKey, String(deadline.current)); } catch {}
    }
    setSeconds(Math.ceil((deadline.current - Date.now()) / 1000));
    setFromBasic(basic);
    setOpen(true);
    return true;
  }

  useEffect(() => {
    function leave(e: MouseEvent) {
      if (e.relatedTarget || e.clientY > 0 || e.buttons || !matchMedia("(any-hover: hover)").matches) return;
      if (show(false)) document.removeEventListener("mouseleave", leave);
    }
    document.addEventListener("mouseleave", leave);
    return () => document.removeEventListener("mouseleave", leave);
  }, []);

  useEffect(() => {
    const dialog = modal.current;
    if (!open || !dialog) return;
    const layer = document.createElement("div");
    if (Element.prototype.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      layer.className = "promo-burst";
      layer.setAttribute("aria-hidden","true");
      dialog.append(layer);
      burst(layer, innerHeight * .68);
    }
    function update() {
      const left = deadline.current - Date.now();
      setSeconds(Math.max(0, Math.ceil(left / 1000)));
      if (left <= 0) dialog?.close();
    }
    const timer = window.setInterval(update, 250);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pageshow", update);
    return () => {
      layer.remove();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pageshow", update);
    };
  }, [open]);

  return { modal, deadline, seconds, fromBasic, show, setOpen };
}

export function Ofertas(){
  const promo = useComboOffer();
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const heading = title.current;
    if (!heading || !window.IntersectionObserver || !Element.prototype.animate) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.className = "offer-confetti";
    layer.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:45";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.5 || reduced.matches) return;
      observer.disconnect();
      document.body.append(layer);
      burst(layer, Math.min(innerHeight * .96, entry.boundingClientRect.top + 185));
    }, {threshold: 0.5});
    observer.observe(heading);
    return () => { observer.disconnect(); layer.remove(); };
  }, []);
  return <div className="collection"><div className="center"><p className="eyebrow">Escolha sua edição</p><h2 ref={title}>O livro ou a coleção completa?</h2>
    <p>Por mais <strong>R$ 17,10</strong>, você leva três livros extras, incluindo o bônus sem álcool.</p></div>
    <div className="plans">{[false,true].map(combo=><article key={String(combo)} className={combo?"featured":""}>
      {combo && <div className="ribbon">Melhor custo-benefício · 51% de desconto</div>}
      <Shelf count={combo?4:1}/><h3>{combo?"Coleção completa":"Livro individual"}</h3>
      <ul>{["O Livro dos Cem Drinks · 101 receitas em 230 páginas","Guia de Uso · por onde começar e como consultar o material",...(combo?["A Arte da Harmonização","Drinks que Vendem","Brinde · Zero — 50 Drinks sem Álcool"]:[]),"Acesso vitalício · pagamento único","Garantia de 7 dias"].map(item=><li key={item}><Check size={16}/>{item}</li>)}</ul>
      <div className="price"><s>De R$ {combo?"96,00 em compras separadas":"38,00"}</s><strong>R$ {combo?"47,00":"29,90"}</strong>Economize R$ {combo?"49,00":"8,10"}</div>
      <a className="buy" onClick={e=>{
        if (!combo && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && promo.show(true)) e.preventDefault();
      }} id={combo?"btn-checkout-combo":"btn-checkout-offer"} href={"https://pay.wiapy.com/"+(combo?"JU03IUB_SxC":"5nFt5iAoDz")+window.location.search}>{combo?"Quero a coleção completa":"Quero o livro"}</a>
    </article>)}</div>
    <dialog className="combo-promo" ref={promo.modal} aria-labelledby="promo-heading" onClose={()=>promo.setOpen(false)}>
      <button className="promo-close" aria-label="Fechar oferta" onClick={()=>promo.modal.current?.close()}><X size={21}/></button>
      <div className="promo-clock">Oferta exclusiva <span role="timer">{String(Math.floor(promo.seconds/60)).padStart(2,"0")}:{String(promo.seconds%60).padStart(2,"0")}</span></div>
      <Shelf count={4}/>
      <h2 id="promo-heading">Leve a coleção completa</h2>
      <p>Por mais <strong>R$ 10,00</strong> em relação ao livro individual, leve também <em>A Arte da Harmonização</em>, <em>Drinks que Vendem</em> e o bônus <em>Zero — 50 Drinks sem Álcool</em>.</p>
      <div className="promo-price"><s>R$ 47,00</s> <strong>R$ 39,90</strong></div>
      <a id="btn-checkout-promo" className="buy" href={promo.seconds>0 ? promoUrl+window.location.search : undefined}
        onClick={e=>{if(Date.now()>=promo.deadline.current){e.preventDefault();promo.modal.current?.close();}}}>
        Quero o combo por R$ 39,90
      </a>
      {promo.fromBasic
        ? <a className="promo-skip" href={basicUrl+window.location.search}>Continuar só com o livro por R$ 29,90</a>
        : <button className="promo-skip" onClick={()=>promo.modal.current?.close()}>Voltar à página</button>}
    </dialog>
  </div>
}
