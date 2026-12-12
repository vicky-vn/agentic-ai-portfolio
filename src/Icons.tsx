import { useId } from 'react'

export type GlyphName = 'experience' | 'skills' | 'education' | 'projects' | 'agentic-ai' | 'certifications' | 'contact' | 'about'

const colors = {
  experience: ['#ffb445','#fe611c','#b33405'],
  skills: ['#61bfff','#167aea','#0944ae'],
  education: ['#ffcb56','#f69c08','#bb5105'],
  projects: ['#3adbbb','#00a488','#006653'],
  'agentic-ai': ['#ffb46a','#ff641a','#be3905'],
  certifications: ['#75beff','#267ff6','#1046af'],
  contact: ['#4fd7be','#09a991','#006253'],
  about: ['#ffb46a','#ff641a','#be3905'],
}

// Every node uses the same light source and a small bevel, even in the compact list.
export function Glyph({name}:{name:GlyphName}) {
  const id = useId()
  const [light,mid,dark] = colors[name]
  const paint='url(#'+id+')'
  return <svg className="glyph" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1=".15" x2=".84" y1="0" y2="1">
        <stop stopColor={light}/><stop offset=".6" stopColor={mid}/><stop offset="1" stopColor={dark}/>
      </linearGradient>
    </defs>
    {name==='experience' && <>
      <rect x="22" y="9" width="20" height="17" rx="5" stroke={dark} strokeWidth="5"/>
      <rect x="22" y="8" width="20" height="17" rx="5" stroke={mid} strokeWidth="4"/>
      <rect x="6" y="18" width="52" height="38" rx="7" fill={dark}/>
      <rect x="6" y="18" width="52" height="36" rx="7" fill={paint}/>
      <path d="M6 28v7Q31 50 58 35v-7" fill={dark} opacity=".55"/>
      <path d="M5 24q0-7 8-7h38q8 0 8 7v7q-1 4-7 5-20 7-40 0-7-2-7-5Z" fill={paint}/>
      <path d="M9 19q2-1 5-1h36q4 0 6 2" stroke="#fff" opacity=".5"/>
      <rect x="27" y="34" width="10" height="11" rx="2.5" fill={dark}/>
      <rect x="27" y="33" width="10" height="10" rx="2.5" fill="#fff9e7"/>
    </>}
    {name==='skills' && <>
      <rect x="4" y="10" width="56" height="45" rx="9" fill={dark}/>
      <rect x="4" y="8" width="56" height="45" rx="9" fill={paint}/>
      <path d="M5 21h54" stroke={dark} opacity=".45"/>
      {[12,18,24].map(x=><circle key={x} cx={x} cy="15" r="1.8" fill="white"/>)}
      <path d="m22 30-7 6 7 6m20-12 7 6-7 6m-7-15-6 18" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"/>
    </>}
    {name==='education' && <>
      <path d="M13 28v16q18 17 38 0V28" fill={paint}/>
      <path d="m13 32 19 10 19-10v-6H13Z" fill={dark} opacity=".58"/>
      <path d="M57 26v16" stroke={dark} strokeWidth="3.3"/>
      <path d="M54 48q3-17 6 0Z" fill={dark} stroke={mid} strokeWidth="2.5"/>
      <path d="m4 27 28 14 28-14v-4H4Z" fill={dark}/>
      <path d="M3 25q-2-2 1-4L30 9q2-1 4 0l26 12q3 2 0 4L34 37q-2 1-4 0Z" fill={paint}/>
      <path d="m31 23 16 7" stroke="#fff" opacity=".65" strokeWidth="2"/>
      <ellipse cx="31" cy="23" rx="4" ry="2.5" fill="#fff8d0"/>
    </>}
    {name==='projects' && <>
      <path d="M4 19q0-7 7-7h15l7 7h20q6 0 6 7v21q0 6-6 6H10q-6 0-6-6Z" fill={dark}/>
      <path d="M4 18q0-7 7-7h14l7 7h21q6 0 6 7H4Z" fill={paint}/>
      <rect x="10" y="21" width="44" height="21" rx="3" fill="#c6f9de"/>
      <path d="M4 32q-1-7 6-7h46q6 0 5 6l-3 17q-1 6-7 6H11q-6 0-6-6Z" fill={paint}/>
      <path d="M26 39h13" stroke="white" strokeLinecap="round" strokeWidth="4"/>
    </>}
    {name==='agentic-ai' && <>
      <path d="M32 9v13" stroke={dark} strokeWidth="4"/>
      <circle cx="32" cy="8" r="5" fill={paint}/>
      <rect x="1" y="30" width="62" height="16" rx="5" fill={dark}/>
      <rect x="6" y="17" width="52" height="39" rx="14" fill={dark}/>
      <rect x="6" y="15" width="52" height="39" rx="14" fill={paint}/>
      <rect x="12" y="23" width="40" height="24" rx="10" fill="#242424" stroke="#ffcc91" strokeWidth="1.5"/>
      <g className="eyes" fill="#fff2ca"><rect x="21" y="30" width="6" height="10" rx="3"/><rect x="37" y="30" width="6" height="10" rx="3"/></g>
    </>}
    {name==='certifications' && <>
      <path d="m17 36-6 23 11-4 6 6 5-20 5 20 6-6 10 4-6-24Z" fill={dark}/>
      {Array.from({length:8},(_,i)=><rect key={i} x="25" y="4" width="14" height="46" rx="6" transform={'rotate('+45*i+' 32 27)'} fill={mid}/>)}
      <circle cx="32" cy="27" r="21" fill={paint}/>
      <circle cx="32" cy="27" r="16.5" stroke="#fff9" strokeWidth="1.5"/>
      <path d="m23 27 6 6 12-12" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.5"/>
    </>}
    {name==='contact' && <>
      <path d="M5 30q-4-2 1-5L57 6l-7 48q-1 5-6 2L28 44l-7 6-2-15Z" fill={dark}/>
      <path d="M5 29q-4-2 1-5L55 5q5-2 4 4l-9 43q-1 5-6 2L26 41l-6-7Z" fill={paint}/>
      <path d="M19 34 49 14 26 41l-5 9Z" fill="#c3ffea"/>
      <path d="m21 50 5-9 3 3Z" fill="#67d6c8"/>
    </>}
    {name==='about' && <><circle cx="32" cy="20" r="13" fill={paint}/><path d="M9 54q1-18 23-18t23 18Z" fill={paint}/></>}
  </svg>
}
