"use client";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "./portfolio-data";
const links = [["About","about"],["Experience","experience"],["Skills","skills"],["Work","projects"],["Labs","labs"],["Contact","contact"]];
export function Navbar(){
 const [open,setOpen]=useState(false);
 const [active,setActive]=useState("");
 useEffect(()=>{
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:"-45% 0px -50% 0px"});
  links.forEach(([,id])=>{const el=document.getElementById(id);el&&io.observe(el)});
  return()=>io.disconnect();
 },[]);
 return <header className="nav"><div className="nav-bar">
  <a href="#home" className="flex items-center gap-2.5 font-bold" onClick={()=>setOpen(false)}><span className="flex h-9 w-9 items-center justify-center rounded-full text-[13px]" style={{background:"var(--accent)",color:"var(--accent-ink)"}}>JK</span><span className="hidden sm:inline">Jigar Kalariya</span></a>
  <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">{links.map(([l,id])=><a key={id} href={`#${id}`} className={`nav-link ${active===id?"on":""}`}>{l}</a>)}</nav>
  <div className="flex items-center gap-2">
   <a href={`mailto:${profile.email}`} className="btn btn-primary hidden !min-h-0 !px-4 !py-2.5 !text-[13.5px] sm:inline-flex">Hire me <ArrowUpRight size={15}/></a>
   <button aria-label={open?"Close menu":"Open menu"} aria-expanded={open} className="btn btn-ghost !min-h-0 !p-2.5 md:hidden" onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
  </div></div>
  {open&&<nav className="sheet md:hidden" aria-label="Mobile">{links.map(([l,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{l}</a>)}<a href={`mailto:${profile.email}`} className="btn btn-primary mt-1">Hire me</a></nav>}
 </header>;
}
