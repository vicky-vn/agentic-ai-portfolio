import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Maximize, Minus, MousePointerClick, Pause, Play, Plus, X, Zap } from 'lucide-react'
import { Glyph } from './Icons'
import { portfolio as p, fullName, profilePictureUrl } from './data/portfolio'
import { order, sections, type Section } from './sections'

type Point={x:number; y:number}
type Box=Point & {w:number; h:number}
type Layout=Record<Section,Box>
type Line={d:string; from:Section; to:Section; end:Point; vertical?:boolean}
type Props={select:(id:Section)=>void; current:Section|null}
const interval = 5500
const rows:([Section]|[Section,Section])[]=[['experience','projects'],['skills'],['education','certifications']]
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n))

// All port positions and wires are calculated in the same coordinate space as the buttons.
function layout(width:number,height:number,compact:boolean) {
  const boxes={} as Layout
  const edges:Line[]=[]
  const side=compact?clamp(width*.162,55,73):clamp(width*.088,72,Math.min(102,height*.18))
  const aboutWidth=compact?Math.min(342,width*.9):clamp(width*.233,202,284)
  const mid=height*.456
  const startY=compact?64:mid
  const left=compact?width/2:aboutWidth/2+16
  boxes.about={x:left,y:startY,w:aboutWidth,h:compact?118:clamp(width*.247,241,306)}
  boxes.contact=compact?{x:width/2,y:height-39,w:204,h:70}:{x:width*.918,y:mid,w:side,h:side}
  const at=(n:number,col:0|1|2)=>({
    x:width*(compact ? [.262,.5,.738] : [.419,.5435,.668])[col],
    y:compact ? 206+n*((height-396)/2) : mid+height*(n-1)*.339,
    w:side,h:side,
  })
  const horizontal=(from:Section,to:Section)=>{
    const a=boxes[from], b=boxes[to]
    const x=a.x+a.w/2, right=b.x-b.w/2, offset=(right-x)*.52
    edges.push({from,to,d:'M'+x+' '+a.y+' C'+(x+offset)+' '+a.y+' '+(right-offset)+' '+b.y+' '+right+' '+b.y,end:{x:right,y:b.y}})
  }
  rows.forEach(([a,b=a],i)=>{
    const first=boxes[a]=at(i,a===b ? 1 : 0)
    const last=a===b ? first : (boxes[b]=at(i,2))
    if(compact) {
      const x=first.x-side/2,y=first.y,rail=width*.058
      const end={x:width/2,y:height-74}
      edges.push({from:'about',to:a,end:{x,y},d:'M'+width/2+' 123 v8 Q'+width/2+' 145 '+(width/2-15)+' 145 H'+(rail+16)+' Q'+rail+' 145 '+rail+' 161 V'+(y-17)+' Q'+rail+' '+y+' '+(rail+17)+' '+y+' H'+x})
      const right=width-rail
      edges.push({from:b,to:'contact',end,vertical:true,d:'M'+(last.x+side/2)+' '+y+' H'+(right-16)+' Q'+right+' '+y+' '+right+' '+(y+16)+' V'+(end.y-34)+' q0 14 -14 14 H'+(end.x+13)+' q-13 0 -13 13 V'+end.y})
    } else {
      horizontal('about',a)
      horizontal(b,'contact')
    }
    if(a!==b) horizontal(a,b)
  })
  return {boxes,edges}
}

function pathFor(id:Section|null) {
  return id ? rows.find(row=>row.includes(id)) : undefined
}

function Wires({edges,active,ran}:{edges:Line[];active:Section|null;ran:Section[]}) {
  const path=pathFor(active)
  return <svg className="wires" aria-hidden="true">
    {edges.map(({from,to,d,end,vertical},i)=>{
      const selected=active && (!path || path.includes(from) || path.includes(to))
      const complete=ran.includes(from)&&ran.includes(to)
      return <g key={from+to} className={selected?'energized':complete?'passed':''}>
        <path d={d} className="wire"/>
        <path d={d} pathLength="100" className="spark" style={{animationDelay:-(i%3)*.98+'s'}}/>
        <path d="M-15 -4.6L-6 0L-15 4.6Z" transform={'translate('+end.x+' '+end.y+') rotate('+(vertical?90:0)+')'} fill="currentColor"/>
      </g>
    })}
  </svg>
}

function NodeContent({id}:{id:Section}) {
  return id==='about'?<>
    <div className="portrait"><img src={profilePictureUrl} alt=""/><span><Zap fill="currentColor"/></span></div>
    <div className="who"><h1>{fullName}</h1><span>{p.role}</span></div>
    <div className="aboutLink">About me <ArrowUpRight/></div>
  </>:<>
    <Glyph name={id}/>
    <span className="nodeName"><strong>{sections[id].name}</strong><small>{sections[id].hint}</small></span>
  </>
}

function TourBar({step,paused,move,toggle,stop,select}:{
  step:number;paused:boolean;move:(n:number)=>void;toggle:()=>void;stop:()=>void;select:()=>void
}) {
  const item=sections[order[step]]
  return <div className="tour">
    <div className="progress" key={step+(paused?'p':'r')} aria-hidden="true">
      <i style={{width:(100*step/order.length)+'%'}}/>
      {!paused && <i className="countdown" style={{width:(100/order.length)+'%',animationDuration:interval+'ms'}}/>}
    </div>
    <button className="playing" aria-label={paused?'Resume tour':'Pause tour'} onClick={toggle}>{paused?<Play fill="currentColor"/>:<Pause fill="currentColor"/>}</button>
    <button className="snippet" key={step} onClick={select} aria-label={'Explore '+item.name}>
      <b>{step+1} / {order.length}</b><strong>{item.name} <ArrowUpRight/></strong>
      <span>{item.summary}</span>
    </button>
    <div className="tourControls">
      <button disabled={step===0} aria-label="Previous stop" onClick={()=>move(step-1)}><ChevronLeft/></button>
      <button aria-label={step===order.length-1?'Finish tour':'Next stop'} onClick={()=>move(step+1)}>{step===order.length-1?<Check/>:<ChevronRight/>}</button>
      <button aria-label="End tour" onClick={stop}><X/></button>
    </div>
  </div>
}

export function Workflow({select,current}:Props) {
  const board=useRef<HTMLDivElement>(null)
  const [{width,height,compact},setSize]=useState({width:1100,height:540,compact:false})
  const [hover,setHover]=useState<Section|null>(null)
  const [step,setStep]=useState<number|null>(null)
  const [paused,setPaused]=useState(false)
  const [hidden,setHidden]=useState(document.hidden)
  const [zoom,setZoom]=useState(1)
  const [pan,setPan]=useState({x:0,y:0})
  const drag=useRef<Point|null>(null)
  const tour=step!==null
  const active=current??(tour?order[step]:hover)
  const visited=tour?order.slice(0,step):[]
  const {boxes,edges}=layout(width,height,compact)
  function reset(){setZoom(1);setPan({x:0,y:0})}
  function move(n:number){setStep(n<order.length?n:null)}
  function start(){reset();setHover(null);setStep(0);setPaused(false)}
  function stop(){setStep(null);setHover(null)}
  function inspect(id:Section){setPaused(true);setHover(null);select(id)}
  useLayoutEffect(()=>{
    const el=board.current!
    const observer=new ResizeObserver(()=>{
      const mobile=window.matchMedia('(max-width: 759px)').matches
      setSize({width:el.clientWidth,height:el.clientHeight,compact:mobile})
      reset()
    })
    observer.observe(el)
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    const update=()=>setHidden(document.hidden)
    document.addEventListener('visibilitychange',update)
    return ()=>document.removeEventListener('visibilitychange',update)
  },[])
  useEffect(()=>{
    if(!tour || paused || current || hidden) return
    const timer=setTimeout(()=>move(step+1),interval)
    return ()=>clearTimeout(timer)
  },[step,tour,paused,current,hidden])
  useEffect(()=>{
    if(!tour || !compact || current) return
    const node=board.current?.querySelector<HTMLElement>('[data-active=true]')
    node?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  },[step,compact,tour,current])
  function changeZoom(n:number) {
    setZoom(z=>clamp(Math.round((z+n)*10)/10,.7,1.6))
    setPan({x:0,y:0})
  }
  function grab(e:PointerEvent<HTMLDivElement>) {
    if(compact || e.button!==0 || (e.target as HTMLElement).closest('button')) return
    board.current!.classList.add('dragging')
    drag.current={x:e.clientX-pan.x,y:e.clientY-pan.y}
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function slide(e:PointerEvent<HTMLDivElement>) {
    if(!drag.current) return
    const dx=width*zoom*.52,dy=height*zoom*.52
    setPan({x:clamp(e.clientX-drag.current.x,-dx,dx),y:clamp(e.clientY-drag.current.y,-dy,dy)})
  }
  return <main className={'canvas'+(tour?' running':'')}>
    <div className="viewport" onPointerDown={grab} onPointerMove={slide} onLostPointerCapture={()=>{
        drag.current=null
        board.current!.classList.remove('dragging')
      }}>
      <div ref={board} className="board" style={{transform:'translate('+pan.x+'px,'+pan.y+'px) scale('+zoom+')'}}>
        <Wires edges={edges} active={active} ran={visited}/>
        {order.map((id,i)=>{
          const {x,y,w,h}=boxes[id]
          return <button key={id} className={'node '+id+(visited.includes(id)?' done':'')}
            style={{left:x,top:y,width:w,height:h,'--delay':i*.05+'s'} as CSSProperties}
            data-section={id} data-active={id===active} aria-label={'Open '+sections[id].name}
            onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(id)}} onPointerLeave={()=>setHover(null)}
            onFocus={e=>{if(e.target.matches(':focus-visible')){setHover(id);reset()}}} onBlur={()=>setHover(null)}
            onClick={()=>inspect(id)}>
            {id!=='about' && <span className="port inlet"/>}
            <NodeContent id={id}/>
            {id!=='contact' && <span className="port outlet"/>}
            {visited.includes(id)&&<span className="tick"><Check/></span>}
          </button>
        })}
      </div>
    </div>
    <div className="canvasFoot">
      {tour?<TourBar step={step} paused={paused||hidden} move={move} toggle={()=>setPaused(!paused)} stop={stop} select={()=>inspect(order[step])}/>:
      <>
        <div className="tools">
          <button aria-label="Fit workflow" title="Fit workflow" onClick={reset}><Maximize/></button>
          <button aria-label="Zoom out" disabled={zoom<=.7} onClick={()=>changeZoom(-.1)}><Minus/></button>
          <span>{Math.round(zoom*100)}%</span>
          <button aria-label="Zoom in" disabled={zoom>=1.6} onClick={()=>changeZoom(.1)}><Plus/></button>
        </div>
        <button className="run" onClick={start}><Play fill="currentColor"/>Run portfolio</button>
        <span className="hint"><MousePointerClick/>Click a node to explore</span>
      </>}
    </div>
  </main>
}
