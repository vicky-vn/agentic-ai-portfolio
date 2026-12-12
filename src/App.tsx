import { useEffect, useRef, useState } from 'react'
import {
  Activity, ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, BadgeCheck, Bot, Braces,
  ChevronDown, Cloud, CodeXml, Database, Download, FileText, Github, GraduationCap,
  Linkedin, Mail, MapPin, Menu, Network, Play, Radar, ShieldCheck, X,
} from 'lucide-react'
import { fullName, portfolio as p, profilePictureUrl, publicFileUrl, resumeUrl, type PortfolioEntry } from './data/portfolio'
import { AgentDemo, stages } from './AgentDemo'
import { Orb } from './Orb'

const sections = ['Home','Projects','Experience','Skills','Credentials']
const external = {target:'_blank',rel:'noreferrer'}

function Header() {
  const [open,setOpen] = useState(false)
  const [active,setActive] = useState('Home')
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    const elements = sections.map(name=>document.getElementById(name.toLowerCase()))
    function update() {
      let index = 0
      elements.forEach((el,i)=>{if(el && el.getBoundingClientRect().top<=140) index=i})
      setActive(sections[index])
    }
    function escape(e:KeyboardEvent) {
      if(e.key==='Escape' && open) {setOpen(false);menu.current?.focus()}
    }
    function dismiss(e:PointerEvent|FocusEvent) {
      if (open && e.target instanceof Node && !menu.current?.closest('header')?.contains(e.target)) {
        setOpen(false)
      }
    }
    update()
    document.addEventListener('pointerdown',dismiss)
    document.addEventListener('focusin',dismiss)
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('keydown',escape)
    return ()=>{
      document.removeEventListener('pointerdown',dismiss)
      document.removeEventListener('focusin',dismiss)
      window.removeEventListener('scroll',update)
      window.removeEventListener('keydown',escape)
    }
  },[open])
  return <header>
    <div className="wrap bar">
      <a className="brand" href="#home" aria-label={fullName+' home'} onClick={()=>setOpen(false)}>
        <img alt="" src={publicFileUrl('favicon.svg')}/>
      </a>
      <button ref={menu} className="icon-btn menu" aria-expanded={open} aria-controls="navigation" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="navigation" aria-label="Main" className={open?'open':''}>
        {sections.map(name=><a key={name} href={'#'+name.toLowerCase()} aria-current={active===name?'location':undefined} onClick={()=>setOpen(false)}>{name}</a>)}
      </nav>
      <a className="btn secondary resume" href={resumeUrl} {...external}><FileText/>Résumé<ArrowUpRight/></a>
    </div>
  </header>
}

function Socials() {
  return <div className="socials">
    {['GitHub','LinkedIn'].map(label=>{
      const link=p.contact.links.find(l=>l.label===label)
      return link && <a key={label} aria-label={label} href={link.href} {...external}>{label==='GitHub'?<Github/>:<Linkedin/>}</a>
    })}
    <a href={'mailto:'+p.contact.email} aria-label="Email"><Mail/></a>
    <span><MapPin/>{p.location}</span>
  </div>
}

type Launch = {launch:(stage:number)=>void}

function Hero({launch}:Launch) {
  return <section id="home">
    <div className="wrap hero">
      <div className="intro">
        <div className="label"><i className="pulse"/>Building agentic AI</div>
        <h1>{p.name.first}<br/><span>{p.name.last}.</span></h1>
        <p>{p.intro}</p>
        <div className="actions">
          <button className="btn primary" onClick={()=>launch(0)}><Play fill="currentColor"/>Run agent demo</button>
          <a className="btn secondary" href="#projects">View projects<ArrowDown/></a>
        </div>
        <Socials/>
      </div>
      <div className="system" role="group" aria-label="Explore the agent workflow">
        <Orb/>
        {stages.map(({label,Icon},i)=><button key={label} className={'node node-'+i} aria-label={'Start demo at '+label} onClick={()=>launch(i)}>
          <Icon/>{label}<i/>
        </button>)}
      </div>
    </div>
  </section>
}

function Illustration({id}:{id:string}) {
  return <div className={'art '+id} aria-hidden="true">
    {id==='agent-lab'?<><span><Braces/></span><i/><span><Bot/></span><i/><span><ShieldCheck/></span></>:
      id==='filterit'?<><div className="sheet"><b/><b/><b/><b/></div><span><ShieldCheck/></span></>:
      <svg viewBox="0 0 240 100" fill="none" stroke="currentColor">
        {[13,24,16,25,32,48,34,42,31,60,45,52,74,61,80].map((h,i)=><rect key={i} x={i*16} y={96-h} width="9" height={h} fill="currentColor" opacity=".27"/>)}
        <path d="M0 75L23 55L48 60L80 34L125 53L148 23L174 36L200 12L218 20L234 4" strokeWidth="2.5"/>
        <circle cx="234" cy="4" r="3" fill="currentColor"/>
      </svg>}
  </div>
}

function Tags({tags=[]}:{tags?:string[]}) {
  return <div className="tags">{tags.map(tag=><span key={tag}>{tag}</span>)}</div>
}

function Projects({launch}:Launch) {
  return <section className="wrap block" id="projects">
    <h2>Selected projects</h2>
    <div className="grid">
      {p.projects.map(item=><article className="project card" key={item.id}>
        <Illustration id={item.id}/>
        <div className="body">
          <h3>{item.title}</h3><p>{item.description}</p>
          <Tags tags={item.tags}/>
          {item.id==='agent-lab'?<button className="link" onClick={()=>launch(0)}>Run agent demo <ArrowRight/></button>:
            item.links?.map(link=><a className="link" key={link.href} href={link.href} {...external}>{link.label} <ArrowUpRight/></a>)}
        </div>
      </article>)}
    </div>
  </section>
}

function Logo({entry}:{entry:PortfolioEntry}) {
  return entry.icon && <img className="logo" src={publicFileUrl(entry.icon)} alt="" loading="lazy"/>
}

function Experience() {
  return <section className="wrap block career" id="experience">
    <div className="bio">
      <h2>About me</h2>
      <div className="identity">
        <img src={profilePictureUrl} loading="lazy" alt={p.profilePicture.alt}/>
        <div><h3>{fullName}</h3><span>{p.years}+ years of experience</span></div>
      </div>
      {p.about.map(text=><p key={text}>{text}</p>)}
      <a className="link" href={resumeUrl} download><Download/>Download résumé</a>
    </div>
    <div>
      <h2>Experience</h2>
      {p.experience.map(job=><details className="job" key={job.id}>
        <summary>
          <Logo entry={job}/>
          <div><h3>{job.organization}</h3><p>{job.title}</p><small>{job.period}</small></div>
          <ChevronDown/>
        </summary>
        <div className="history">
          <p>{job.description}</p>
          <ul>{job.highlights?.map(text=><li key={text}>{text}</li>)}</ul>
          <Tags tags={job.tags}/>
        </div>
      </details>)}
    </div>
  </section>
}

const skillIcons = [CodeXml,Network,Radar,Activity,Database,Cloud]
function Skills({launch}:Launch) {
  const [expanded,setExpanded]=useState(false)
  return <section className="wrap block" id="skills">
    <div className="row"><h2>Technical skills</h2><button className="link" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'Show less':'Show all'}<ChevronDown/></button></div>
    <article className="card skill focus">
      <div>
        <h3><Bot/>{p.focus.title}</h3>
        <Tags tags={p.focus.tools}/>
      </div>
      <button className="link" onClick={()=>launch(0)}>See the workflow<ArrowRight/></button>
    </article>
    <div className="grid">
      {p.skills.map((group,i)=>{
        const Icon = skillIcons[i]??CodeXml
        return <article className="card skill" key={group.id}>
          <h3><Icon/>{group.title}</h3>
          <Tags tags={expanded?group.tools.concat(group.moreTools??[]):group.tools}/>
        </article>
      })}
    </div>
  </section>
}

function Credentials() {
  return <section className="wrap block" id="credentials">
    <h2><GraduationCap/>Education</h2>
    <div className="degrees">
      {p.education.map(item=><article className="card credential" key={item.id}>
        <Logo entry={item}/><div><h3>{item.title}</h3><p>{item.organization}</p><small>{item.period}</small></div>
      </article>)}
    </div>
    <h2><BadgeCheck/>Certifications</h2>
    <div className="grid">
      {p.certifications.map(item=><a className="credential cert card" key={item.id} href={item.links?.[0].href} {...external}>
        <Logo entry={item}/><div><h3>{item.title}</h3><small>{item.period}</small></div><ArrowUpRight/>
      </a>)}
    </div>
  </section>
}

function Footer() {
  return <footer><div className="wrap">
    <div className="row"><h2>Let’s connect<span>.</span></h2><a href="#home" className="icon-btn" aria-label="Back to top"><ArrowUp/></a></div>
    <div className="contacts">
      <a href={'mailto:'+p.contact.email}><Mail/>{p.contact.email}</a>
      {p.contact.links.map(l=><a key={l.label} href={l.href} {...external}>{l.icon && <img src={publicFileUrl(l.icon)} alt=""/>}{l.label}<ArrowUpRight/></a>)}
    </div>
  </div></footer>
}

function DemoDialog({startAt,close}:{startAt:number;close:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const el=dialog.current!
    el.showModal()
    return ()=>el.close()
  },[])
  return <dialog ref={dialog} aria-labelledby="demo-title" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
    <AgentDemo startAt={startAt} close={close}/>
  </dialog>
}

export function App() {
  const [demo,setDemo]=useState<number|null>(null)
  return <>
    <Header/>
    <main>
      <Hero launch={setDemo}/>
      <Projects launch={setDemo}/>
      <Experience/>
      <Skills launch={setDemo}/>
      <Credentials/>
    </main>
    <Footer/>
    {demo!==null && <DemoDialog startAt={demo} close={()=>setDemo(null)}/>}
  </>
}
