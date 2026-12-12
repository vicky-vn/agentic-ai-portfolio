import { useEffect } from 'react'

// A manual popover can paint above a modal without taking focus or intercepting taps.
function sparkle({button,clientX,clientY}:PointerEvent) {
  if(button!==0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const burst=document.createElement('span')
  burst.className='sparkles'
  burst.setAttribute('aria-hidden','true')
  burst.style.left=clientX+'px'
  burst.style.top=clientY+'px'
  const offset=Math.random()*45
  for(let i=0;i<8;i++) {
    const star=document.createElement('i')
    star.style.setProperty('--angle',offset+i*45+'deg')
    star.style.setProperty('--distance',28+Math.round(Math.random()*22)+'px')
    burst.append(star)
  }
  document.body.append(burst)
  if('showPopover' in burst) {
    burst.popover='manual'
    burst.showPopover()
  }
  window.setTimeout(()=>burst.remove(),650)
}

// A dialog opened by the same tap would otherwise cover that tap's sparkle.
function raiseSparkles({target}:Event) {
  if(!(target instanceof HTMLDialogElement) || !target.open) return
  document.querySelectorAll<HTMLElement>('.sparkles[popover]').forEach(burst=>{
    burst.hidePopover()
    burst.showPopover()
  })
}

export function useSparkles() {
  useEffect(()=>{
    document.addEventListener('pointerdown',sparkle,true)
    document.addEventListener('toggle',raiseSparkles,true)
    return ()=>{
      document.removeEventListener('pointerdown',sparkle,true)
      document.removeEventListener('toggle',raiseSparkles,true)
    }
  },[])
}
