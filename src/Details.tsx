import { useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Download, FileText, Github,
  Mail, MapPin, Maximize2, Minimize2, X,
} from 'lucide-react'
import { portfolio as p, fullName, greeting, profilePictureUrl, publicFileUrl, resumeUrl, type PortfolioEntry } from './data/portfolio'
import { useReveal } from './useReveal'
import { Glyph } from './Icons'
import { order, sections, type Section } from './sections'

const external = {target:'_blank',rel:'noreferrer'}

function Tags({items}:{items?:string[]}) {
  return <div className="tags">{items?.map(t=><span key={t}>{t}</span>)}</div>
}

function Logo({entry}:{entry:PortfolioEntry}) {
  return entry.icon && <img className="logo" src={publicFileUrl(entry.icon)} alt=""/>
}

function Details({id}:{id:Section}) {
  switch(id) {
    case 'about': return <>
      <div className="identity">
        <img src={profilePictureUrl} alt={p.profilePicture.alt}/>
        <div><h3>{fullName}</h3><p>{p.role}</p><span><MapPin/>{p.location}</span></div>
      </div>
      <p>{greeting}</p>
      {p.about.map(text=><p key={text}>{text}</p>)}
      <div className="files">
        <a className="solid" href={resumeUrl} {...external}><FileText/>View résumé</a>
        <a href={resumeUrl} download><Download/>Download PDF</a>
      </div>
    </>
    case 'experience': return p.experience.map(job=>
      <details key={job.id} className="entry">
        <summary><Logo entry={job}/><div><h3>{job.organization}</h3><p>{job.title}</p><small>{job.period}</small></div><ChevronDown/></summary>
        <div className="history"><p>{job.description}</p>
          <ul>{job.highlights?.map(text=><li key={text}>{text}</li>)}</ul>
          <Tags items={job.tags}/>
        </div>
      </details>)
    case 'skills': return p.skills.map(group=>
      <details className="entry" key={group.id}>
        <summary><h3>{group.title}</h3><ChevronDown/></summary>
        <div className="history"><Tags items={group.tools.concat(group.moreTools??[])}/></div>
      </details>)
    case 'projects': return p.projects.map(project=>
      <details className="entry" key={project.id}>
        <summary><div><h3>{project.title}</h3><small>{project.tags?.slice(0,3).join(' · ')}</small></div><ChevronDown/></summary>
        <div className="history">
          <p>{project.description}</p>
          {project.highlights && <ul>{project.highlights.map(text=><li key={text}>{text}</li>)}</ul>}
          <Tags items={project.tags}/>
          {project.links?.map(link=><a className="repo" key={link.href} href={link.href} {...external}><Github/>{link.label}<ArrowUpRight/></a>)}
        </div>
      </details>)
    case 'education': return p.education.map(item=>
      <article className="credential" key={item.id}><Logo entry={item}/><div><h3>{item.title}</h3><p>{item.organization}</p><small>{item.period}</small></div></article>)
    case 'certifications': return p.certifications.map(item=>
      <a className="credential badge" key={item.id} href={item.links?.[0].href} {...external}>
        <Logo entry={item}/><div><h3>{item.title}</h3><small>{item.period}</small></div><ArrowUpRight/>
      </a>)
    case 'contact': return <>
      <div className="identity"><img src={profilePictureUrl} alt=""/><div><h3>{fullName}</h3><p>{p.role}</p><span><MapPin/>{p.location}</span></div></div>
      <a className="channel" href={'mailto:'+p.contact.email}><Mail/>{p.contact.email}<ArrowUpRight/></a>
      {p.contact.links.map(l=><a className="channel" key={l.href} href={l.href} {...external}>
        {l.icon&&<img alt="" src={publicFileUrl(l.icon)}/>}{l.label}<ArrowUpRight/></a>)}
      <a className="channel" href={resumeUrl} download><FileText/>Download résumé<Download/></a>
    </>
  }
}

const highlights:Partial<Record<Section,string>>={
  experience:'I built a Python tool that replays failed API requests to help pinpoint errors.',
  projects:'FilterIt redacts personal data. CryptoXtract turns market data into SQL tables.',
  skills:'I use Python, C# and SQL to build APIs, investigate failures and automate checks.',
}

export function TourSection({step,pause}:{step:number;pause:()=>void}) {
  const scroll=useRef<HTMLDivElement>(null)
  const id=order[Math.min(step,order.length-1)]
  useReveal(scroll,id)
  const item=sections[id]
  return <section className="tourPage drawer" aria-labelledby="tour-title">
    <div className="drawerTitle" aria-live="polite" aria-atomic="true">
      <Glyph key={id} name={id}/>
      <div key={'title-'+id}><h2 id="tour-title">{item.name}</h2><small>{item.hint}</small></div>
      <span className="position">{step===order.length?'Tour complete':(step+1)+' / '+order.length}</span>
    </div>
    <div className="details" key={id} ref={scroll} onClick={pause} onFocus={pause}
      onWheel={pause} onTouchMove={pause} onScroll={event=>{if(event.currentTarget.scrollTop>0) pause()}}>
      <div>
        {highlights[id] && <p className="highlight">{highlights[id]}</p>}
        <Details id={id}/>
      </div>
    </div>
  </section>
}

type Props={current:Section|null; close:()=>void; select:(section:Section)=>void}

export function Drawer({current,close,select}:Props) {
  // Keep the outgoing content in the dialog until its native exit transition ends.
  const [last,setLast]=useState(current)
  const [expanded,setExpanded]=useState(false)
  const id=current??last
  const dialog=useRef<HTMLDialogElement>(null)
  const scroll=useRef<HTMLDivElement>(null)
  useReveal(scroll,current)
  useLayoutEffect(()=>{
    const el=dialog.current
    if(!el) return
    if(!current) {
      el.close()
      Promise.allSettled(el.getAnimations().map(animation=>animation.finished)).then(()=>{
        if(!el.open) setLast(null)
      })
      return
    }
    setLast(current)
    scroll.current!.scrollTop=0
    setExpanded(false)
    if(el.open) return
    // A fast reopen can interrupt the exit before the old details unmount.
    el.querySelectorAll('details[open]').forEach(entry=>entry.removeAttribute('open'))
    const source=document.querySelector(`[data-section="${current}"]`)?.getBoundingClientRect()
    if(source && source.bottom>0 && source.top<innerHeight) {
      el.style.setProperty('--from-x',source.left+source.width/2+'px')
      el.style.setProperty('--from-y',source.top+source.height/2+'px')
    } else {
      el.style.removeProperty('--from-x')
      el.style.removeProperty('--from-y')
    }
    el.showModal()
  },[current])
  if(!id) return null
  const index=order.indexOf(id)
  const next=order[(index+1)%order.length]
  const sizeLabel=expanded?'Restore section':'Maximize section'
  return <dialog ref={dialog} aria-labelledby="section-name" className={expanded?'expanded':''}
    onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current) close()}}>
    <div className="drawer">
      <div className="drawerTitle">
        <Glyph key={id} name={id}/><div><h2 id="section-name">{sections[id].name}</h2><small>{sections[id].hint}</small></div>
        <button className="iconBtn resize" onClick={()=>setExpanded(!expanded)} title={sizeLabel} aria-label={sizeLabel}>
          {expanded?<Minimize2/>:<Maximize2/>}
        </button>
        <button className="iconBtn" onClick={close} aria-label="Close section"><X/></button>
      </div>
      <div className="details" ref={scroll}><div key={id}><Details id={id}/></div></div>
      <div className="drawerFoot">
        <button className="iconBtn" aria-label="Previous section" onClick={()=>select(order[(index+order.length-1)%order.length])}><ArrowLeft/></button>
        <span>{index+1} / {order.length}</span>
        <button className="solid" onClick={()=>select(next)}>{sections[next].name}<ArrowRight/></button>
      </div>
    </div>
  </dialog>
}
