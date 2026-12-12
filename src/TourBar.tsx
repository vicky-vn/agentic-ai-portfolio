import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from 'lucide-react'
import { greeting } from './data/portfolio'
import { order, sections, type Section } from './sections'

const seconds=6
export const tourDuration=order.length*seconds

const highlights:Record<Section,string>={
  about:`${greeting} I investigate AI platform issues at Accenture.`,
  experience:'I built a Python tool that replays failed API requests to help pinpoint errors.',
  projects:'FilterIt redacts personal data. CryptoXtract turns market data into SQL tables.',
  skills:'I use Python, C# and SQL to build APIs, investigate failures and automate checks.',
  education:'I earned my Master of Applied Computing at the University of Windsor.',
  certifications:'My Microsoft and AWS credentials cover data engineering, cloud services and AI.',
  contact:'Send me an email, connect on LinkedIn or explore my code on GitHub.',
}

type Props={
  step:number
  paused:boolean
  move:(step:number)=>void
  toggle:()=>void
  stop:()=>void
  replay:()=>void
  explore:(id:Section)=>void
}

export function TourBar({step,paused,move,toggle,stop,replay,explore}:Props) {
  const playButton=useRef<HTMLButtonElement>(null)
  const [hidden,setHidden]=useState(document.hidden)
  const [speed,setSpeed]=useState(1)
  const countdown=useRef<HTMLElement>(null)
  const remaining=useRef(seconds*1000)
  const complete=step===order.length
  const playing=!complete && !paused && !hidden
  const id=order[step]
  const last=step===order.length-1

  useEffect(()=>{
    playButton.current?.focus({preventScroll:true})
    const update=()=>setHidden(document.hidden)
    document.addEventListener('visibilitychange',update)
    return ()=>document.removeEventListener('visibilitychange',update)
  },[])
  // Track time at 1× so changing speed or pausing preserves the current position.
  useEffect(()=>{remaining.current=seconds*1000},[step])
  useEffect(()=>{
    if(!playing) return
    // Reduced motion disables the CSS animation, so the timer drives navigation.
    countdown.current?.getAnimations()[0]?.updatePlaybackRate(speed)
    const start=performance.now()
    const timer=setTimeout(()=>move(step+1),remaining.current/speed)
    return ()=>{
      clearTimeout(timer)
      remaining.current=Math.max(0,remaining.current-(performance.now()-start)*speed)
    }
  },[step,playing,move,speed])

  const action=complete?'Replay tour':playing?'Pause tour':'Resume tour'
  return <div className="tour" role="region" aria-label="Workflow tour">
    <div className="timeline">
      {order.map((section,i)=>
        <button key={section} onClick={()=>move(i)} title={sections[section].name}
          aria-label={'Jump to '+sections[section].name} aria-current={i===step?'step':undefined}>
          <span>{i<step?<i/>:i===step?<i ref={countdown} className="countdown" style={{
            animationDuration:seconds+'s',animationPlayState:playing?'running':'paused'
          }}/>:null}</span>
        </button>)}
    </div>
    <button ref={playButton} className="playing" aria-label={action} title={action} onClick={complete?replay:toggle}>
      {complete?<RotateCcw/>:playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}
    </button>
    <div className="tourText" aria-live="polite" aria-atomic="true">
      {complete?<div className="snippet">
        <strong><Check/> Workflow complete</strong>
        <span>Choose a section to explore or replay the tour.</span>
      </div>:<button className="snippet" key={id} onClick={()=>explore(id)} aria-label={'Explore '+sections[id].name}>
        <b>{step+1} / {order.length}</b>
        <strong>{sections[id].name} <ArrowUpRight/></strong>
        <span>{highlights[id]}</span>
      </button>}
    </div>
    <div className="tourControls">
      <div className="speed">
        <select aria-label="Playback speed" title="Playback speed" value={speed}
          onChange={e=>setSpeed(Number(e.target.value))}>
          {[1,1.25,1.5,2].map(rate=><option key={rate} value={rate}>{rate}×</option>)}
        </select>
        <ChevronDown aria-hidden="true"/>
      </div>
      <button disabled={step===0} aria-label="Previous stop" title="Previous stop" onClick={()=>move(step-1)}><ChevronLeft/></button>
      {complete?<button className="forward" onClick={()=>explore('contact')}>Contact <ArrowUpRight/></button>:
        <button className="forward" aria-label={last?'Finish tour':'Next stop'} onClick={()=>move(step+1)}>
          {last?'Finish':'Next'}{last?<Check/>:<ChevronRight/>}
        </button>}
      <button aria-label="End tour" title="End tour" onClick={stop}><X/></button>
    </div>
  </div>
}
