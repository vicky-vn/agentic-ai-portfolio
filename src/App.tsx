import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, FileText, Github, Linkedin, List, Workflow as FlowIcon } from 'lucide-react'
import { fullName, portfolio as p, profilePictureUrl, resumeUrl } from './data/portfolio'
import { Brand } from './Brand'
import { Glyph } from './Icons'
import { TourBar } from './TourBar'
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
  const [step,move]=useState<number|null>(null)
  const [paused,setPaused]=useState(false)
  const runButton=useRef<HTMLButtonElement>(null)
  function startTour(){
    window.scrollTo(0,0)
    setPaused(false)
    move(0)
  }
  function endTour(){
    move(null)
    requestAnimationFrame(()=>runButton.current?.focus({preventScroll:true}))
  }
  useEffect(()=>{
    function update(){move(null);setRoute(readRoute())}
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
    <header className={step!==null?'tourHeader':''}>
      <Brand/>
      {step!==null?<TourBar step={step} paused={paused} move={move} setPaused={setPaused} stop={endTour}/>:<nav aria-label="Portfolio view">
        <button onClick={()=>navigate(false)} aria-pressed={!list}><FlowIcon/>Workflow</button>
        <button onClick={()=>navigate(true)} aria-pressed={list}><List/>List</button>
      </nav>}
      <div className="headerActions">
        {p.contact.links.filter(l=>['GitHub','LinkedIn'].includes(l.label)).map(l=>
          <a className="social" key={l.label} href={l.href} aria-label={l.label} target="_blank" rel="noreferrer">{l.label==='GitHub'?<Github/>:<Linkedin/>}</a>)}
        <ThemeToggle/>
        <a className="solid resume" aria-label="Résumé" href={resumeUrl} target="_blank" rel="noreferrer"><FileText/>Résumé<ArrowUpRight/></a>
      </div>
    </header>
    {list?<ListView select={select}/>:<Workflow select={select} current={current}
      step={step} paused={paused} move={move} pause={()=>setPaused(true)} start={startTour} runButton={runButton}/>}
    <Drawer current={current} close={close} select={select}/>
  </>
}
