"use client";
import { useState } from "react";
import { ArrowUpRight, ArrowUp, Download, Github, Linkedin, Mail, MapPin, Phone, Code2, Server, Cloud, ShieldCheck, Workflow, GraduationCap, Award, Map, Landmark, Store } from "lucide-react";
import { Navbar } from "./navbar";
import { Reveal } from "./reveal";
import { certifications, education, engineeringProjects, experiences, productProjects, profile, skillGroups } from "./portfolio-data";

const projectIcons = { map: Map, landmark: Landmark, store: Store } as const;
const skillIcons = [Code2, Server, Cloud, ShieldCheck, Workflow];
const stats = [["3+","Years experience"],["3","Enterprise platforms"],["6","Cloud & security labs"],["2","Certifications"]];

function Head({n,eyebrow,title,desc}:{n:string;eyebrow:string;title:string;desc?:string}){
 return <Reveal className="mb-12"><p className="eyebrow mono">{n} — {eyebrow}</p><h2 className="h2">{title}</h2>{desc&&<p className="lead mt-4">{desc}</p>}</Reveal>;
}

export function Portfolio(){
 const [filter,setFilter]=useState("All");
 const filters=["All","Cloud","DevOps","Networking","Security"];
 const labs=engineeringProjects.filter(p=>filter==="All"||p.type===filter);
 const [exp]=experiences;
 return <><Navbar/><main>
  {/* HERO */}
  <section id="home" className="pt-32 pb-16 sm:pt-40 sm:pb-24"><div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
   <Reveal>
    <span className="chip !text-[13px]" style={{color:"var(--ink)"}}><span className="dot mr-2.5"/>Open to relevant opportunities</span>
    <h1 className="mt-7 text-[clamp(2.5rem,7.4vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">Angular developer building <span style={{color:"var(--accent)"}}>reliable web products</span> end to end.</h1>
    <p className="lead mt-6">I&apos;m {profile.name}. I build enterprise admin platforms, real-time dispatch tools and cloud infrastructure that teams depend on every day.</p>
    <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#projects" className="btn btn-primary">View my work <ArrowUpRight size={17}/></a><a href={profile.resume} download className="btn btn-ghost"><Download size={16}/> Download resume</a></div>
    <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm" style={{color:"var(--muted)"}}>
     <span className="inline-flex items-center gap-2"><MapPin size={16}/>{profile.location}</span>
     <a className="inline-flex items-center gap-2 hover:text-[var(--accent)]" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn</a>
     <a className="inline-flex items-center gap-2 hover:text-[var(--accent)]" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>
    </div>
   </Reveal>
   <Reveal delay={.1}><div className="card">
    <div className="flex items-center gap-4"><div className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-extrabold" style={{background:"var(--soft)",color:"var(--accent)"}}>JK</div><div><p className="text-lg font-bold leading-tight">{profile.name}</p><p className="text-sm" style={{color:"var(--muted)"}}>{profile.role}</p></div></div>
    <dl className="mt-6 grid gap-4 border-t pt-6 text-sm" style={{borderColor:"var(--line)"}}>
     {[["Currently",`${exp.company}`],["Since","December 2023"],["Focus","Angular · Node.js · AWS"]].map(([k,v])=><div key={k} className="flex justify-between gap-4"><dt style={{color:"var(--muted)"}}>{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}
    </dl>
    <div className="mt-6 flex flex-wrap gap-2">{["Angular","TypeScript","Node.js","MongoDB","AWS"].map(s=><span key={s} className="chip">{s}</span>)}</div>
   </div></Reveal>
  </div></section>

  {/* STATS */}
  <section aria-label="Highlights"><div className="wrap"><div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border md:grid-cols-4" style={{background:"var(--line)",borderColor:"var(--line)"}}>
   {stats.map(([n,l])=><div key={l} className="p-6 sm:p-8" style={{background:"var(--surface)"}}><p className="text-4xl font-extrabold tracking-tight sm:text-5xl">{n}</p><p className="mt-1 text-sm" style={{color:"var(--muted)"}}>{l}</p></div>)}
  </div></div></section>

  {/* ABOUT */}
  <section id="about" className="sec"><div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
   <Head n="01" eyebrow="About" title="Solving the whole problem, not just the screen."/>
   <Reveal delay={.08}><p className="text-lg leading-8 sm:text-xl sm:leading-9">{profile.summary}</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
     <div className="card lift"><Code2 style={{color:"var(--accent)"}}/><h3 className="mt-4 font-bold">Product engineering</h3><p className="mt-2 text-sm" style={{color:"var(--muted)"}}>Admin experiences, ERP workflows, dispatcher tools and API-connected applications.</p></div>
     <div className="card lift"><ShieldCheck style={{color:"var(--accent)"}}/><h3 className="mt-4 font-bold">Cloud &amp; security</h3><p className="mt-2 text-sm" style={{color:"var(--muted)"}}>AWS infrastructure, network segmentation, VPNs and automation explored through hands-on labs.</p></div>
    </div></Reveal>
  </div></section>

  {/* EXPERIENCE */}
  <section id="experience" className="sec" style={{background:"var(--surface)",borderBlock:"1px solid var(--line)"}}><div className="wrap">
   <Head n="02" eyebrow="Experience" title="Where I make an impact." desc="Enterprise web application development and operational platforms."/>
   <Reveal><div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
    <div className="lg:sticky lg:top-28 lg:self-start"><p className="mono text-sm" style={{color:"var(--accent)"}}>{exp.period}</p><h3 className="mt-3 text-2xl font-bold">{exp.role}</h3><p className="mt-1 font-medium">{exp.company}</p><p className="text-sm" style={{color:"var(--muted)"}}>{exp.location}</p></div>
    <ol className="grid gap-0">{exp.bullets.map((b,i)=><li key={b} className="grid grid-cols-[40px_1fr] gap-3 border-t py-5 first:border-t-0 first:pt-0" style={{borderColor:"var(--line)"}}><span className="mono text-sm" style={{color:"var(--accent)"}}>{String(i+1).padStart(2,"0")}</span><p style={{color:"var(--muted)"}}>{b}</p></li>)}</ol>
   </div></Reveal>
  </div></section>

  {/* SKILLS */}
  <section id="skills" className="sec"><div className="wrap">
   <Head n="03" eyebrow="Toolkit" title="Technologies I work with." desc="A practical toolkit across frontend, backend, cloud infrastructure and networking."/>
   <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{skillGroups.map((g,i)=>{const Icon=skillIcons[i];return <Reveal key={g.title} delay={i*.04}><div className="card lift h-full"><div className="mb-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{background:"var(--soft)",color:"var(--accent)"}}><Icon size={19}/></span><h3 className="font-bold">{g.title}</h3></div><div className="flex flex-wrap gap-2">{g.skills.map(s=><span key={s} className="chip">{s}</span>)}</div></div></Reveal>})}</div>
  </div></section>

  {/* PROJECTS */}
  <section id="projects" className="sec" style={{background:"var(--surface)",borderBlock:"1px solid var(--line)"}}><div className="wrap">
   <Head n="04" eyebrow="Selected work" title="Products built for real workflows." desc="Professional application projects. Repositories for these are not published."/>
   <div style={{borderBottom:"1px solid var(--line)"}}>{productProjects.map(p=>{const Icon=projectIcons[p.icon as keyof typeof projectIcons];return <Reveal key={p.number}><article className="row">
    <div className="flex items-center gap-4 md:block"><span className="mono text-sm" style={{color:"var(--accent)"}}>{p.number}</span><span className="flex h-11 w-11 items-center justify-center rounded-xl md:mt-4" style={{background:"var(--soft)",color:"var(--accent)"}}><Icon size={20}/></span></div>
    <div><p className="eyebrow">{p.category}</p><h3 className="mt-2 text-2xl font-bold leading-snug">{p.name}</h3><p className="mt-3" style={{color:"var(--muted)"}}>{p.description}</p>
     <ul className="mt-5 grid gap-2.5 text-sm" style={{color:"var(--muted)"}}>{p.contributions.map(x=><li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{background:"var(--accent)"}}/>{x}</li>)}</ul></div>
    <div className="flex flex-wrap content-start gap-2">{p.stack.map(s=><span key={s} className="chip">{s}</span>)}</div>
   </article></Reveal>})}</div>
  </div></section>

  {/* LABS */}
  <section id="labs" className="sec"><div className="wrap">
   <Head n="05" eyebrow="Cloud & security labs" title="Learning by building." desc="Hands-on projects across cloud deployment, infrastructure as code, networking and security."/>
   <div className="-mx-6 mb-8 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter labs">{filters.map(f=><button key={f} role="tab" aria-selected={filter===f} onClick={()=>setFilter(f)} className="btn !min-h-0 !px-4 !py-2.5 !text-[13.5px] shrink-0" style={filter===f?{background:"var(--ink)",color:"var(--bg)"}:{border:"1px solid var(--line)",background:"var(--surface)",color:"var(--muted)"}}>{f}</button>)}</div>
   <div className="grid gap-4 md:grid-cols-2">{labs.map(p=><article key={p.number} className="card lift flex h-full flex-col"><div className="flex items-center justify-between"><span className="chip" style={{color:"var(--accent)",background:"var(--soft)",borderColor:"transparent"}}>{p.type}</span><span className="mono text-xs" style={{color:"var(--muted)"}}>{p.number}</span></div><h3 className="mt-5 text-lg font-bold leading-snug">{p.name}</h3><p className="mt-3 flex-1 text-sm leading-7" style={{color:"var(--muted)"}}>{p.description}</p><div className="mt-5 flex flex-wrap gap-2">{p.stack.map(s=><span key={s} className="chip">{s}</span>)}</div><a href={p.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 border-t pt-5 text-sm font-semibold" style={{borderColor:"var(--line)",color:"var(--accent)"}}>View source on GitHub <ArrowUpRight size={15}/></a></article>)}</div>
  </div></section>

  {/* CREDENTIALS */}
  <section id="credentials" className="sec" style={{background:"var(--surface)",borderBlock:"1px solid var(--line)"}}><div className="wrap grid gap-14 lg:grid-cols-2">
   <div><Head n="06" eyebrow="Certifications" title="Continuous learning."/><div className="grid gap-3">{certifications.map(c=><div key={c.name} className="card flex gap-4 !p-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{background:"var(--soft)",color:"var(--accent)"}}><Award size={20}/></span><div><h3 className="font-bold leading-snug">{c.name}</h3><p className="mt-1 text-sm" style={{color:"var(--muted)"}}>{c.issuer}</p><p className="mono mt-2 text-xs" style={{color:"var(--muted)"}}>{c.date}{c.credential?` · ID ${c.credential}`:""}</p></div></div>)}</div></div>
   <div><Head n="07" eyebrow="Education" title="Academic background."/><div className="grid gap-3">{education.map(e=><div key={e.degree} className="card flex gap-4 !p-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{background:"var(--soft)",color:"var(--accent)"}}><GraduationCap size={20}/></span><div><h3 className="font-bold leading-snug">{e.degree}</h3><p className="mt-1 text-sm" style={{color:"var(--muted)"}}>{e.institution}</p><p className="mono mt-2 text-xs" style={{color:"var(--muted)"}}>{e.year}</p></div></div>)}</div>
    <div className="mt-7 flex flex-wrap gap-2">{["Gujarati · Native","Hindi · Professional","English · Working proficiency"].map(x=><span key={x} className="chip">{x}</span>)}</div></div>
  </div></section>

  {/* CONTACT */}
  <section id="contact" className="sec"><div className="wrap"><Reveal><div className="inv p-8 sm:p-14">
   <p className="eyebrow mono" style={{color:"inherit",opacity:.7}}>08 — Contact</p>
   <h2 className="mt-4 max-w-[18ch] text-[clamp(2rem,5.5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">Let&apos;s build something together.</h2>
   <p className="mt-5 max-w-xl opacity-75">Open to Angular and full-stack roles, cloud-focused projects and engineering collaboration.</p>
   <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a className="btn" style={{background:"var(--inv-ink)",color:"var(--inv-bg)"}} href={`mailto:${profile.email}?subject=${encodeURIComponent("Portfolio inquiry")}`}>Start a conversation <Mail size={16}/></a><a className="btn" style={{border:"1px solid color-mix(in srgb,var(--inv-ink) 30%,transparent)"}} href={profile.resume} download><Download size={16}/> Resume</a></div>
   <div className="mt-12 grid gap-4 border-t pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4" style={{borderColor:"color-mix(in srgb,var(--inv-ink) 20%,transparent)"}}>
    <a href={`mailto:${profile.email}`} className="flex items-center gap-2.5 break-all"><Mail size={16}/>{profile.email}</a>
    <a href={`tel:${profile.phone.replaceAll(" ","")}`} className="flex items-center gap-2.5"><Phone size={16}/>{profile.phone}</a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2.5"><Linkedin size={16}/>LinkedIn <ArrowUpRight size={13}/></a>
    <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2.5"><Github size={16}/>GitHub <ArrowUpRight size={13}/></a>
   </div>
  </div></Reveal></div></section>
 </main>
 <footer className="border-t py-8" style={{borderColor:"var(--line)"}}><div className="wrap flex flex-col items-center justify-between gap-3 text-sm sm:flex-row" style={{color:"var(--muted)"}}><p>© {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; TypeScript.</p><a href="#home" className="inline-flex items-center gap-2 hover:text-[var(--accent)]">Back to top <ArrowUp size={14}/></a></div></footer></>;
}
