import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from 'lucide-react'
import { order, sections } from './sections'

const seconds=6
export const tourDuration=order.length*seconds

const rates=[1,1.25,1.5,2]

type Props={
  step:number
  paused:boolean
  move:(step:number)=>void
  setPaused:(value:boolean)=>void
  stop:()=>void
}

export function TourBar({step,paused,move,setPaused,stop}:Props) {
  const playButton=useRef<HTMLButtonElement>(null)
  const [hidden,setHidden]=useState(document.hidden)
  const [rate,setRate]=useState(0)
  const speed=rates[rate]
  const nextRate=(rate+1)%rates.length
  const countdown=useRef<HTMLElement>(null)
  const remaining=useRef(seconds*1000)
  const complete=step===order.length
  const playing=!complete && !paused && !hidden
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

  useEffect(()=>{
    function onKey(event:KeyboardEvent) {
      if(event.key==='Escape') stop()
    }
    window.addEventListener('keydown',onKey)
    return ()=>window.removeEventListener('keydown',onKey)
  },[stop])

  function playPause() {
    if(complete) move(0)
    setPaused(playing)
  }
  const action=complete?'Replay tour':playing?'Pause tour':'Resume tour'
  return <div className="tour" role="region" aria-label="Workflow tour">
    <div className="timeline">
      {order.map((section,i)=>
        <button key={section} onClick={()=>move(i)} title={sections[section].name}
          aria-label={'Seek to '+sections[section].name} aria-current={i===step?'step':undefined}>
          <span>{i<step?<i/>:i===step?<i ref={countdown} className="countdown" style={{
            animationDuration:seconds+'s',animationPlayState:playing?'running':'paused'
          }}/>:null}</span>
        </button>)}
    </div>
    <button disabled={step===0} aria-label="Previous stop" title="Previous stop" onClick={()=>move(step-1)}><ChevronLeft/></button>
    <button ref={playButton} className="playing" aria-label={action} title={action} onClick={playPause}>
      {complete?<RotateCcw/>:playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}
    </button>
    <button disabled={complete} aria-label={last?'Finish tour':'Next stop'} title={last?'Finish tour':'Next stop'} onClick={()=>move(step+1)}>
      {last?<Check/>:<ChevronRight/>}
    </button>
    <button className="speed" aria-label={`Playback speed ${speed}×. Change to ${rates[nextRate]}×`}
      title={`Playback speed · Next ${rates[nextRate]}×`} onClick={()=>setRate(nextRate)}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20" pathLength="100"/>
        <circle cx="24" cy="24" r="20" pathLength="100" strokeDasharray={`${(rate+1)*100/rates.length} 100`}/>
      </svg>
      <span aria-live="polite">{speed}×</span>
    </button>
    <button className="endTour" aria-label="End tour" title="End tour (Esc)" onClick={stop}><X/></button>
  </div>
}
