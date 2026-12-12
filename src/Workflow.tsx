import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from 'react'
import { ArrowUpRight, Check, Maximize, Minus, MousePointerClick, Play, Plus, Zap } from 'lucide-react'
import { tourDuration } from './TourBar'
import { TourSection } from './Details'
import { Glyph } from './Icons'
import { portfolio as p, fullName, profilePictureUrl } from './data/portfolio'
import { order, sections, type Section } from './sections'

type Point={x:number; y:number}
type Box=Point & {w:number; h:number}
type Layout=Record<Section,Box>
type Line={d:string; from:Section; to:Section; end:Point; vertical?:boolean}
type Props={
  select:(id:Section)=>void
  current:Section|null
  step:number|null
  paused:boolean
  move:(index:number)=>void
  pause:()=>void
  start:()=>void
  runButton:RefObject<HTMLButtonElement|null>
}
const rows:([Section]|[Section,Section])[]=[['experience','projects'],['skills'],['education','certifications']]
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n))

// All port positions and wires are calculated in the same coordinate space as the buttons.
function layout(width:number,height:number,compact:boolean,tour:boolean) {
  const boxes={} as Layout
  const edges:Line[]=[]
  const mid=height*(tour && compact ? .5 : .456)
  const vertical=compact && !tour
  let side:number
  if(tour) {
    // Keep all seven stops visible while the section is open.
    side=compact?Math.min(46,width*.14,height*.25):clamp(width*.125,48,Math.min(84,height*.21))
    boxes.about={x:width*.10,y:mid,w:side,h:side}
    boxes.contact={x:width*.90,y:mid,w:side,h:side}
  } else if(compact) {
    side=clamp(width*.162,55,73)
    boxes.about={x:width/2,y:64,w:Math.min(342,width*.9),h:118}
    boxes.contact={x:width/2,y:height-39,w:204,h:70}
  } else {
    side=clamp(width*.088,72,Math.min(102,height*.18))
    const w=clamp(width*.233,202,284)
    boxes.about={x:w/2+16,y:mid,w,h:clamp(width*.247,241,306)}
    boxes.contact={x:width*.918,y:mid,w:side,h:side}
  }
  // Leave space for the two lines of text above the mobile return wire.
  const firstRow=clamp(height-414,190,206)
  const rowGap=(height-190-firstRow)/2
  const columns=tour ? [.32,.5,.68] : vertical ? [.262,.5,.738] : [.419,.5435,.668]
  const at=(n:number,col:0|1|2)=>({
    x:width*columns[col],
    y:vertical ? firstRow+n*rowGap : mid+height*(n-1)*(tour ? .32 : .339),
    w:side,h:side,
  })
  const horizontal=(from:Section,to:Section)=>{
    const a=boxes[from], b=boxes[to]
    const x=a.x+a.w/2, right=b.x-b.w/2, offset=(right-x)*(tour ? .78 : .52)
    edges.push({from,to,d:'M'+x+' '+a.y+' C'+(x+offset)+' '+a.y+' '+(right-offset)+' '+b.y+' '+right+' '+b.y,end:{x:right,y:b.y}})
  }
  rows.forEach(([a,b=a],i)=>{
    const first=boxes[a]=at(i,a===b ? 1 : 0)
    const last=a===b ? first : (boxes[b]=at(i,2))
    if(vertical) {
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

function Wires({edges,active,ran,tour}:{edges:Line[];active:Section|null;ran:Section[];tour:boolean}) {
  const path=pathFor(active)
  return <svg className="wires" aria-hidden="true">
    {edges.map(({from,to,d,end,vertical},i)=>{
      const selected=tour ? to===active || (active==='about' && from==='about')
        : active && (!path || path.includes(from) || path.includes(to))
      const complete=ran.includes(from)&&ran.includes(to)
      return <g key={from+to} className={selected?'energized':complete?'passed':''}>
        <path d={d} className="wire"/>
        <path d={d} pathLength="100" className="trace" data-from={from} data-to={to}/>
        <path d={d} pathLength="100" className="spark" style={{animationDelay:tour?'0s':-(i%3)*.98+'s'}}/>
        <path d="M-15 -4.6L-6 0L-15 4.6Z" transform={'translate('+end.x+' '+end.y+') rotate('+(vertical?90:0)+')'} fill="currentColor"/>
      </g>
    })}
  </svg>
}

function NodeContent({id,tour}:{id:Section;tour:boolean}) {
  return id==='about'?<>
    <div className="portrait">
      <div className="portraitCrop"><img src={profilePictureUrl} alt=""/></div>
      <span><Zap fill="currentColor"/></span>
    </div>
    {tour?<span className="nodeName"><strong>{sections.about.name}</strong></span>:<>
    <div className="who"><h1>{fullName}</h1><span>{p.role}</span></div>
    <div className="aboutLink">About me <ArrowUpRight/></div>
    </>}
  </>:<>
    <Glyph name={id}/>
    <span className="nodeName"><strong>{sections[id].name}</strong><small>{sections[id].hint}</small></span>
  </>
}

export function Workflow({select,current,step,paused,move,pause,start,runButton}:Props) {
  const board=useRef<HTMLDivElement>(null)
  const [{width,height,compact},setSize]=useState({width:1100,height:540,compact:false})
  const [hover,setHover]=useState<Section|null>(null)
  const [zoom,setZoom]=useState(1)
  const [pan,setPan]=useState({x:0,y:0})
  const drag=useRef<Point|null>(null)
  const tour=step!==null
  const active=tour ? order[step]??null : current??hover
  const visited=tour?order.slice(0,step):[]
  const {boxes,edges}=layout(width,height,compact,tour)
  function reset(){setZoom(1);setPan({x:0,y:0})}
  function inspect(id:Section){
    setHover(null)
    if(tour) move(order.indexOf(id))
    else select(id)
  }
  useLayoutEffect(()=>{
    const el=board.current!
    function measure(){
      const mobile=window.matchMedia('(max-width: 759px)').matches
      setSize({width:el.clientWidth,height:el.clientHeight,compact:mobile})
      reset()
    }
    // Switching views changes the board size before the next observer callback.
    measure()
    const observer=new ResizeObserver(measure)
    observer.observe(el)
    return ()=>observer.disconnect()
  },[tour])
  function changeZoom(n:number) {
    setZoom(z=>clamp(Math.round((z+n)*10)/10,.7,1.6))
    setPan({x:0,y:0})
  }
  function grab(e:PointerEvent<HTMLDivElement>) {
    if(tour || compact || e.button!==0 || (e.target as HTMLElement).closest('button')) return
    board.current!.classList.add('dragging')
    drag.current={x:e.clientX-pan.x,y:e.clientY-pan.y}
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function slide(e:PointerEvent<HTMLDivElement>) {
    if(!drag.current) return
    const dx=width*zoom*.52,dy=height*zoom*.52
    setPan({x:clamp(e.clientX-drag.current.x,-dx,dx),y:clamp(e.clientY-drag.current.y,-dy,dy)})
  }
  return <main className={'canvas'+(tour?' running':'')} data-paused={paused}>
    <div className="viewport" onPointerDown={grab} onPointerMove={slide} onLostPointerCapture={()=>{
        drag.current=null
        board.current!.classList.remove('dragging')
      }}>
      <div ref={board} className="board" style={{transform:tour?'none':'translate('+pan.x+'px,'+pan.y+'px) scale('+zoom+')'}}>
        <Wires edges={edges} active={active} ran={visited} tour={tour}/>
        {order.map((id,i)=>{
          const {x,y,w,h}=boxes[id]
          return <button key={id} className={'node '+id+(visited.includes(id)?' done':'')}
            style={{left:x,top:y,width:w,height:h,'--delay':i*.05+'s'} as CSSProperties}
            data-section={id} data-active={id===active} aria-current={tour && id===active?'step':undefined}
            aria-label={(tour?'Jump to ':'Open ')+sections[id].name} title={tour?sections[id].name:undefined}
            onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(id)}} onPointerLeave={()=>setHover(null)}
            onFocus={e=>{if(e.target.matches(':focus-visible')){setHover(id);reset()}}} onBlur={()=>setHover(null)}
            onClick={()=>inspect(id)}>
            {id!=='about' && <span className="port inlet"/>}
            <NodeContent id={id} tour={tour}/>
            {id!=='contact' && <span className="port outlet"/>}
            {visited.includes(id)&&<span className="tick"><Check/></span>}
          </button>
        })}
      </div>
    </div>
    {tour?<TourSection step={step} pause={pause}/>:
      <div className="canvasFoot">
        <div className="tools">
          <button aria-label="Fit workflow" title="Fit workflow" onClick={reset}><Maximize/></button>
          <button aria-label="Zoom out" disabled={zoom<=.7} onClick={()=>changeZoom(-.1)}><Minus/></button>
          <span>{Math.round(zoom*100)}%</span>
          <button aria-label="Zoom in" disabled={zoom>=1.6} onClick={()=>changeZoom(.1)}><Plus/></button>
        </div>
        <button ref={runButton} className="run" onClick={start}><Play fill="currentColor"/>Run workflow <span>{tourDuration}s tour</span></button>
        <span className="hint"><MousePointerClick/>Click a node to explore</span>
      </div>}
  </main>
}
