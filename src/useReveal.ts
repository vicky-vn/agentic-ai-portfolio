import { useEffect, type RefObject } from 'react'
import type { Section } from './sections'

// Stagger only items entering together, so a long list never builds up a delay.
export function useReveal(container:RefObject<HTMLElement|null>, section:Section|'list'|null) {
  useEffect(()=>{
    const parent=container.current
    if(!parent || !section || !window.IntersectionObserver) return
    const list=section==='list'
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const observer=new IntersectionObserver(entries=>{
      let delay=0
      for(const entry of entries) {
        if(!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if(motion.matches) continue
        entry.target.animate([
          {opacity:0,translate:'0 20px',scale:'.98'},
          {opacity:1,translate:'0 0',scale:'1'},
        ],{duration:400,delay,easing:'cubic-bezier(.18,.8,.24,1)',fill:'backwards'})
        delay=Math.min(delay+55,220)
      }
    },{root:list?null:parent})
    parent.querySelectorAll(list?'.indexRow':':scope > div > *').forEach(item=>observer.observe(item))
    return ()=>observer.disconnect()
  },[container,section])
}
