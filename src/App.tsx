import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, FileText, Github, Linkedin, List, Workflow as FlowIcon } from 'lucide-react'
import { fullName, portfolio as p, profilePictureUrl, resumeUrl } from './data/portfolio'
import brandUrl from './favicon.svg?no-inline'
import { Glyph } from './Icons'
import { Workflow } from './Workflow'
import { ThemeToggle } from './ThemeToggle'
import { useSparkles } from './useSparkles'
import { useReveal } from './useReveal'
import { Drawer } from './Details'
import { order, sections, type Section } from './sections'

function readRoute() {
  const [view,part]=location.hash.substring(1).split('/')
  const section=(view==='list'?part:view) as Section
  return {list:view==='list',current:order.includes(section)?section:null}
}

function ListView({select}:{select:(id:Section)=>void}) {
  const list=useRef<HTMLElement>(null)
  useReveal(list,'list')
  return <main className="index" ref={list}>
    <div className="profileRow">
      <img src={profilePictureUrl} alt={p.profilePicture.alt}/>
      <div><h1>{fullName}</h1><p>{p.role} · {p.location}</p></div>
    </div>
    {order.map(id=>
      <button className="indexRow" data-section={id} key={id} onClick={()=>select(id)}>
        <Glyph name={id}/><strong>{sections[id].name}</strong>
        <span>{sections[id].summary}</span><ArrowUpRight/>
      </button>)}
  </main>
}

export function App() {
  useSparkles()
  const [{list,current},setRoute]=useState(readRoute)
  useEffect(()=>{
    function update(){setRoute(readRoute())}
    window.addEventListener('hashchange',update)
    return ()=>window.removeEventListener('hashchange',update)
  },[])
  function navigate(isList:boolean,id:Section|null=null) {
    const hash='#'+(isList?'list'+(id?'/'+id:''):id??'home')
    const state={fromCanvas:id!==null && (!current||history.state?.fromCanvas)}
    if(current) history.replaceState(state,'',hash)
    else history.pushState(state,'',hash)
    if(list!==isList) window.scrollTo(0,0)
    setRoute(readRoute())
  }
  function close(){
    if(history.state?.fromCanvas) history.back()
    else navigate(list)
  }
  function select(id:Section){navigate(list,id)}

  return <>
    <header>
      <a className="brand" href="#home" aria-label={fullName+' home'}>
        <svg viewBox="0 0 100 56" aria-hidden="true"><use href={brandUrl+'#vin'}/></svg>
      </a>
      <nav aria-label="Portfolio view">
        <button onClick={()=>navigate(false)} aria-pressed={!list}><FlowIcon/>Workflow</button>
        <button onClick={()=>navigate(true)} aria-pressed={list}><List/>List</button>
      </nav>
      <div className="headerActions">
        {p.contact.links.filter(l=>['GitHub','LinkedIn'].includes(l.label)).map(l=>
          <a className="social" key={l.label} href={l.href} aria-label={l.label} target="_blank" rel="noreferrer">{l.label==='GitHub'?<Github/>:<Linkedin/>}</a>)}
        <ThemeToggle/>
        <a className="solid resume" aria-label="Résumé" href={resumeUrl} target="_blank" rel="noreferrer"><FileText/>Résumé<ArrowUpRight/></a>
      </div>
    </header>
    {list?<ListView select={select}/>:<Workflow select={select} current={current}/>}
    <Drawer current={current} close={close} select={select}/>
  </>
}
