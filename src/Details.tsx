import { useLayoutEffect, useRef } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Download, FileText, Github,
  Mail, MapPin, X,
} from 'lucide-react'
import { portfolio as p, fullName, profilePictureUrl, publicFileUrl, resumeUrl, type PortfolioEntry } from './data/portfolio'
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
      {p.about.map(text=><p key={text}>{text}</p>)}
      <div className="files">
        <a className="solid" href={resumeUrl} {...external}><FileText/>View résumé</a>
        <a href={resumeUrl} download><Download/>Download PDF</a>
      </div>
    </>
    case 'experience': return p.experience.map((job,i)=>
      <details key={job.id} className="job" open={i===0}>
        <summary><Logo entry={job}/><div><h3>{job.organization}</h3><p>{job.title}</p><small>{job.period}</small></div><ChevronDown/></summary>
        <div className="history"><p>{job.description}</p>
          <ul>{job.highlights?.map(text=><li key={text}>{text}</li>)}</ul>
          <Tags items={job.tags}/>
        </div>
      </details>)
    case 'skills': return p.skills.map(group=><article key={group.id}>
      <h3>{group.title}</h3>
      <Tags items={group.tools.concat(group.moreTools??[])}/>
    </article>)
    case 'agentic-ai': return <>
      <p>{p.intro}</p>
      <div className="process">{p.focus.notes.map((note,i)=>
        <article key={note.name}><b>0{i+1}</b><div><h3>{note.name}</h3><p>{note.text}</p></div></article>)}</div>
      <Tags items={p.focus.tools}/>
    </>
    case 'projects': return p.projects.map(project=>
      <article key={project.id}><h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.highlights && <ul>{project.highlights.map(text=><li key={text}>{text}</li>)}</ul>}
        <Tags items={project.tags}/>
        {project.links?.map(link=><a className="repo" key={link.href} href={link.href} {...external}><Github/>{link.label}<ArrowUpRight/></a>)}
      </article>)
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

type Props={id:Section; close:()=>void; select:(section:Section)=>void}

export function Drawer({id,close,select}:Props) {
  const dialog=useRef<HTMLDialogElement>(null)
  const scroll=useRef<HTMLDivElement>(null)
  const index=order.indexOf(id)
  const next=order[(index+1)%order.length]
  useLayoutEffect(()=>{
    const el=dialog.current!
    el.showModal()
    return ()=>el.close()
  },[])
  useLayoutEffect(()=>{scroll.current!.scrollTop=0},[id])
  return <dialog ref={dialog} aria-labelledby="section-name" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="drawer">
      <div className="drawerTitle">
        <Glyph name={id}/><div><h2 id="section-name">{sections[id].name}</h2><small>{sections[id].hint}</small></div>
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
