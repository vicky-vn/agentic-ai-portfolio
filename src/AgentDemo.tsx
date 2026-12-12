import { useEffect, useState } from 'react'
import { Check, CircleAlert, Pause, Play, RotateCcw, ShieldCheck, Terminal, Workflow, X } from 'lucide-react'

export const stages = [
  {label:'Plan', Icon: Workflow},
  {label:'Execute', Icon: Terminal},
  {label:'Verify', Icon: ShieldCheck},
]

const samples = [
  {label:'Invalid payload', status:422, body:{query:'weekly sales'}, retryAfter:0},
  {label:'Rate limit', status:429, body:{query:'weekly sales', region:'CA'}, retryAfter:12},
  {label:'Service outage', status:503, body:{query:'weekly sales', region:'CA'}, retryAfter:0},
]

function diagnose(sample: typeof samples[number]) {
  const {status,body,retryAfter}=sample
  if (status===422) {
    const missing = ['query','region'].filter(key => !(key in body))
    const repaired = {...body,region:'CA'}
    return {
      tool:'validate_schema',
      steps:[
        'Compare the request fields with the search endpoint’s required schema.',
        'Missing field: '+missing.join(', ')+'. Add the sample account’s default region, CA.',
        'Both required fields are present. The corrected sample passes schema validation.',
      ],
      trace: ['POST /search → 422', 'required = ["query", "region"]', JSON.stringify(repaired)],
      result: 'Payload validated', review:false,
    }
  }
  if (status===429 && retryAfter>0) {
    return {
      tool:'schedule_retry',
      steps:[
        'Check the rate limit response for a retry window before sending another request.',
        'The server requests a '+retryAfter+' second delay. Advance the simulation clock and allow one retry.',
        'The sample retry returns 200 with a valid result. Stop retrying.',
      ],
      trace:['POST /search → 429','Retry-After: '+retryAfter, 'T+'+retryAfter+'s  POST /search → 200'],
      result: 'Retry successful',review:false,
    }
  }
  return {
    tool:'check_service',
    steps:[
      'Check service health before changing the request or attempting a retry.',
      'The service is unavailable. Record the error and check for a recovery window.',
      'No recovery window is available. Stop automatic retries and hand the trace to an engineer.',
    ],
    trace:['POST /search → '+status, 'GET /health → 503', 'retry = false   |   review = required'],
    result:'Human review needed',review:true,
  }
}

export function AgentDemo({startAt,close}:{startAt:number;close:()=>void}) {
  const [scenario,setScenario]=useState(0)
  const [step,setStep]=useState(startAt)
  const [playing,setPlaying]=useState(true)
  const run = diagnose(samples[scenario])
  const finished=step===stages.length
  useEffect(()=>{
    if(!playing || finished) return
    const timer=window.setTimeout(()=>setStep(n=>n+1),2400)
    return ()=>window.clearTimeout(timer)
  },[step,scenario,playing,finished])
  function start(index:number) {
    setScenario(index)
    setStep(0)
    setPlaying(true)
  }
  return <div className="demo">
    <div className="demo-head">
      <div><div className="label"><i className="pulse"/>Interactive simulation</div>
      <h2 id="demo-title">API Triage Agent</h2></div>
      <button className="icon-btn" onClick={close} aria-label="Close demo"><X size={20}/></button>
    </div>
    <p>Choose a sample API failure. Follow the agent’s decisions as it tests a fix or asks for human review.</p>
    <div className="choices" role="group" aria-label="Sample failure">
      {samples.map((s,i)=><button key={s.status} aria-pressed={scenario===i} onClick={()=>start(i)}>{s.status} <span>{s.label}</span></button>)}
    </div>
    <ol className="steps" aria-live="polite">
      {stages.map(({label,Icon},i)=><li key={label} className={i<step?'done':i===step?'active':''}>
        <span className="step-icon">{i<step?<Check/>:<Icon/>}</span>
        <div><strong>{label}</strong>
          {i<=step && <><p>{run.steps[i]}</p><code>{i===1 && run.tool+'()  →  '}{run.trace[i]}</code></>}
        </div>
      </li>)}
    </ol>
    <div className="demo-end">
      <strong role="status" className={finished && run.review?'review':''}>
        {finished ? run.review?<CircleAlert/>:<ShieldCheck/> : <i className={playing?'pulse':''}/>}
        {finished ? run.result : playing ? 'Running…' : 'Paused'}
      </strong>
      <button className="btn secondary" onClick={()=>finished?start(scenario):setPlaying(!playing)}>
        {finished?<RotateCcw/>:playing?<Pause/>:<Play/>}{finished?'Replay':playing?'Pause':'Resume'}
      </button>
    </div>
    <small>Runs locally with sample data and predefined rules. No external API or model calls.</small>
  </div>
}
