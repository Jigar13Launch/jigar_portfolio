"use client";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "./portfolio-data";
const links = [["About","#about"],["Experience","#experience"],["Skills","#skills"],["Projects","#projects"],["Labs","#labs"],["Contact","#contact"]];
export function Navbar(){
 const [open,setOpen]=useState(false);
 return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#070a0f]/85 backdrop-blur-xl"><div className="container-shell flex h-[72px] items-center justify-between">
  <a href="#home" className="flex items-center gap-3" onClick={()=>setOpen(false)}><span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-200/20 bg-emerald-200/[0.08] text-sm font-black text-[#7ee7c2]">JK</span><span className="text-sm font-bold tracking-tight text-slate-100">Jigar<span className="text-[#7ee7c2]">.</span></span></a>
  <nav className="hidden items-center gap-7 md:flex">{links.map(([label,href])=><a key={href} className="nav-link text-xs font-medium" href={href}>{label}</a>)}</nav>
  <a href={`mailto:${profile.email}`} className="secondary-button hidden !px-3 !py-2 !text-xs sm:inline-flex">Let&apos;s talk <ArrowUpRight size={14}/></a>
  <button aria-label={open?"Close menu":"Open menu"} className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden" onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
 </div>{open&&<nav className="border-t border-white/10 bg-[#090e15] px-5 py-4 md:hidden"><div className="container-shell grid grid-cols-2 gap-4">{links.map(([label,href])=><a key={href} className="nav-link py-2 text-sm" href={href} onClick={()=>setOpen(false)}>{label}</a>)}</div></nav>}</header>
}
