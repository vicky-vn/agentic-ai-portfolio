import { portfolio as p } from './data/portfolio'
import type { GlyphName } from './Icons'

export type Section = GlyphName
export const order:Section[] = ['about','experience','projects','skills','agentic-ai','education','certifications','contact']
export const sections:Record<Section,{name:string; hint:string; summary:string}>={
  about:{name:'About me',hint:p.location,summary:p.intro},
  experience:{name:'Experience',hint:p.experience.length+' roles · '+p.years+'+ years',summary:p.experience.map(x=>x.organization).filter((org,i,all)=>all.indexOf(org)===i).join(' · ')},
  projects:{name:'Projects',hint:p.projects.length+' repositories',summary:p.projects.map(x=>x.title+' ('+x.tags?.slice(0,2).join(', ')+')').join(' · ')},
  skills:{name:'Technical Skills',hint:p.skills.length+' skill groups',summary:p.skills.map(x=>x.title).join(' · ')},
  'agentic-ai':{name:'Agentic AI',hint:'In development',summary:p.focus.tools.join(' · ')},
  education:{name:'Education',hint:p.education.length+' degrees',summary:p.education.map(x=>x.title).join(' · ')},
  certifications:{name:'Certifications',hint:p.certifications.length+' credentials',summary:p.certifications.filter(x=>x.id.startsWith('microsoft')).length+'× Microsoft Certified · '+p.certifications.filter(x=>x.id.startsWith('aws')).length+'× AWS Certified'},
  contact:{name:'Contact',hint:'Let’s connect',summary:p.contact.email+' · '+p.contact.links.map(x=>x.label).join(' · ')},
}
