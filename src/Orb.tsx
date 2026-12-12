import { useEffect, useRef } from 'react'

// All geometry lives in a 600-unit square. Keep particle positions stable on resize.
function renderOrb(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const c = ctx
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const tau = 2 * Math.PI
  let seed = 19
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const stars = Array.from({length: 1050}, () => {
    const angle = random() * tau, r = 80 + random() * 217
    return [r * Math.cos(angle), r * Math.sin(angle), random() ** 4 * 1.55 + .35, random() * tau]
  })
  let frame = 0, time = 0, last = 0, visible = true
  let tilt = 0, lift = 0, targetX = 0, targetY = 0

  function glow(x: number, y: number, r: number, color: string) {
    const gradient = c.createRadialGradient(x, y, 0, x, y, r)
    gradient.addColorStop(0, color)
    gradient.addColorStop(1, 'transparent')
    c.fillStyle = gradient
    c.fillRect(x-r, y-r, r*2, r*2)
  }

  function orbit(rx: number, ry: number, rotation: number, t: number, color: string) {
    c.save()
    c.rotate(rotation)
    c.beginPath()
    c.ellipse(0, 0, rx, ry, 0, 0, tau)
    c.strokeStyle = color
    c.globalAlpha = .42
    c.lineWidth = .85
    c.stroke()
    for (let j=0; j<2; j++) {
      const angle = t + Math.PI*j
      for (let i=1; i<=24; i++) {
        c.beginPath()
        c.ellipse(0, 0, rx, ry, 0, angle-i*.023, angle-(i-1)*.023)
        c.globalAlpha = (1-i/25)**2
        c.lineWidth = 1.8
        c.stroke()
      }
      const x = rx*Math.cos(angle), y = ry*Math.sin(angle)
      c.globalAlpha = 1
      glow(x,y,15,color)
      c.fillStyle = '#f0faff'
      c.beginPath()
      c.arc(x,y,2.7,0,tau)
      c.fill()
    }
    c.restore()
  }

  function draw() {
    c.setTransform(canvas.width/600,0,0,canvas.height/600,canvas.width/2,canvas.height/2)
    c.clearRect(-300,-300,600,600)
    c.globalCompositeOperation = 'lighter'
    glow(-55,12,235,'#154cff34')
    glow(65,20,198,'#802aff33')
    for (const [x,y,r,phase] of stars) {
      c.globalAlpha = .56 + .42 * Math.sin(time*1.7+phase)
      c.fillStyle = x > 0 ? '#a494ff' : '#72d8ff'
      c.fillRect(x,y,r,r)
    }
    c.globalAlpha = 1
    c.save()
    c.translate(tilt*8,lift*8)
    c.rotate(-.3 + tilt*.16)
    const spectrum = c.createLinearGradient(-155,-70,155,90)
    spectrum.addColorStop(0,'#3bb6ff')
    spectrum.addColorStop(.25,'#21eaff')
    spectrum.addColorStop(.48,'#4278ff')
    spectrum.addColorStop(.76,'#9050ff')
    spectrum.addColorStop(1,'#f289ff')
    c.fillStyle = c.strokeStyle = spectrum
    // A flowing, folded surface with a point lattice over its contours.
    const rows = canvas.clientWidth < 420 ? 78 : 108
    const cols = 176
    for (let i=0; i<=rows; i++) {
      const v = (i/rows - .5) * Math.PI
      const cv = Math.cos(v), sv = Math.sin(v)
      const wave = Math.sin(3*v + time*.68)
      c.beginPath()
      for (let j=0; j<=cols; j++) {
        const u = j/cols*tau + time*.115
        const twist = u + wave*.29
        const z = cv*Math.cos(twist)
        const offset = Math.sin(u*3 + v*4 + time*.52)
        const radius = 162 + 14*cv*offset + 5*Math.cos(u*5 - time)*cv
        const x = radius*cv*Math.sin(twist)
        const y = radius*sv + z*(49*offset + 18*wave + 20*lift)
        if (j===0) c.moveTo(x,y)
        else c.lineTo(x,y)
        if (j%2===0) {
          const size = 1.05 + .64*(z+1)*.5
          c.globalAlpha = .28 + .26*z + .13*cv
          c.fillRect(x,y,size,size)
        }
      }
      c.globalAlpha = .066 + .15*Math.max(0, Math.cos(v*15 + time))
      c.lineWidth = .7
      c.stroke()
    }
    // A brighter ribbon follows the equator, rippling across the front.
    for (let i=0; i<34; i++) {
      const v = i/33 - .5
      c.beginPath()
      for (let j=0; j<=160; j++) {
        const x = j/80 - 1
        const y = Math.sqrt(1-x*x)*(Math.sin(4*x+time*.75+v*2)*37 + v*70 + 14*Math.sin(time*.72+x*8))
        c.lineTo(x*171, y)
      }
      c.globalAlpha = .22 + .12*Math.cos(i)
      c.stroke()
    }
    c.globalAlpha = 1
    glow(-112,-62,105,'#056fff40')
    glow(80,90,125,'#552aff4a')
    c.restore()
    orbit(264,87,-.43+lift*.14, time*.34+2.3, '#558bff')
    orbit(238,127,.71+tilt*.13, time*.29+4.1, '#986dff')
    orbit(215,193,-.8, time*.18+.2, '#388aff')
  }

  function loop(now: number) {
    if (now-last>=32) {
      time += Math.min(50,now-last)/1000
      last = now
      tilt += (targetX-tilt)*.085
      lift += (targetY-lift)*.085
      draw()
    }
    frame = requestAnimationFrame(loop)
  }
  function update() {
    cancelAnimationFrame(frame)
    if (document.hidden || !visible) return
    draw()
    if (!motion.matches) frame = requestAnimationFrame(loop)
  }
  function resize() {
    canvas.width = canvas.height = Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
    update()
  }
  function point(event: PointerEvent) {
    targetX = event.clientX / innerWidth * 2 - 1
    targetY = event.clientY / innerHeight * 2 - 1
  }
  const observer = new IntersectionObserver(([entry])=> { visible = entry.isIntersecting; update() })
  const resizer = new ResizeObserver(resize)
  resizer.observe(canvas)
  observer.observe(canvas)
  window.addEventListener('pointermove', point, {passive:true})
  motion.addEventListener('change', update)
  document.addEventListener('visibilitychange', update)
  return () => {
    observer.disconnect()
    resizer.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove',point)
    motion.removeEventListener('change',update)
    document.removeEventListener('visibilitychange',update)
  }
}

export function Orb() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(()=> { if (ref.current) return renderOrb(ref.current) }, [])
  return <canvas className="orb" ref={ref} aria-hidden="true" />
}
