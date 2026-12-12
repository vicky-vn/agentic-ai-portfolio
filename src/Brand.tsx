import type { MouseEvent } from 'react'
import brandUrl from './favicon.svg?no-inline'
import type { Section } from './sections'

// Times are relative to the tap. The short middle branch meets the others at Contact.
const arrival:Record<Section,number>={
  about:150, experience:510, education:510, skills:700,
  projects:870, certifications:870, contact:1250,
}

function illuminate({currentTarget:logo}:MouseEvent<HTMLButtonElement>) {
  // Repeated taps restart only this effect, leaving the tour and zoom untouched.
  for(const animation of document.getAnimations()) {
    if(animation.id==='vin') animation.cancel()
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const play=(el:Element,frames:Keyframe[],duration:number,delay=0)=>{
    el.animate(frames,{id:'vin',duration,delay,easing:'ease-in-out'})
  }
  play(logo.querySelector('.stem')!,[
    {opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.78},{opacity:0},
  ],1400)
  if(reduced) return
  play(logo.querySelector('svg')!,[
    {scale:'1'},{scale:'.88',rotate:'-5deg'},{scale:'1.12',rotate:'3deg'},{scale:'1',rotate:'0deg'},
  ],510)

  document.querySelectorAll<SVGPathElement>('.trace').forEach(path=>{
    const start=arrival[path.dataset.from as Section]
    const end=arrival[path.dataset.to as Section]
    play(path,[
      {strokeDashoffset:'32',opacity:0},{opacity:1,offset:.18},
      {opacity:1,offset:.85},{strokeDashoffset:'-100',opacity:0},
    ],end-start,start)
  })
  document.querySelectorAll<HTMLElement>('main [data-section]').forEach((item,i)=>{
    const row=item.classList.contains('indexRow')
    const delay=row?120+i*110:arrival[item.dataset.section as Section]
    play(item,[
      {offset:0},{offset:.32,borderColor:'var(--signal)',boxShadow:row?
        'inset 4px 0 var(--signal),inset 0 0 0 120px #ff68141a':
        '0 0 0 5px #ff68142e,0 0 32px #ff681480'},
      {offset:1},
    ],530,delay)
    const icon=item.querySelector('.glyph, .portrait')!
    play(icon,[
      {scale:'1'},{scale:'1.22',rotate:'-6deg'},{scale:'.94',rotate:'2deg'},{scale:'1',rotate:'0deg'},
    ],460,delay)
  })
}

export function Brand() {
  return <button className="brand" aria-label="Play Vin logo animation" title="Light up the portfolio" onClick={illuminate}>
    <svg viewBox="0 0 102 64" aria-hidden="true">
      <use href={brandUrl+'#vin'}/>
      <use className="stem" href={brandUrl+'#stem'}/>
    </svg>
  </button>
}
