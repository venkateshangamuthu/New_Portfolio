import React,{useEffect,useRef,useState} from 'react'
import {GraduationCap,BookOpen,BriefcaseBusiness,Layers,Trophy,Orbit,Mail,Copy} from 'lucide-react'
const milestones=[
 {year:2024,when:'Coimbatore',title:'Starting at KIT',icon:GraduationCap,body:'I chose Computer Science and Business Systems to understand both how software works and the problems it can solve for people.',links:[['Explore my skills','#Skills']]},
 {year:2025,when:'July – October',title:'Learning Java',icon:BookOpen,body:'I spent 12 weeks working through NPTEL’s Programming in Java course and earned an Elite + Silver certificate with 78%.',links:[['Java certificate','cert13']]},
 {year:2025,when:'December',title:'My first development internship',icon:BriefcaseBusiness,body:'At Learnlogicify Technologies, I built responsive interfaces, shared changes through Git and helped the team test and debug client-facing features.',links:[['See my toolkit','#Skills']]},
 {year:2026,when:'September – November',title:'Building tools with AI',icon:Layers,body:'I worked on the TalentPulse frontend, explored code dependencies in Repo-DNA and built a voice-enabled interview coach. I also earned NPTEL Elite + Silver in Cloud Computing.',links:[['TalentPulse AI',2],['Repo-DNA',1],['Interview Coach',0],['Cloud certificate','cert4']]},
 {year:2026,when:'December',title:'1,136 problems solved',icon:Trophy,body:'I reached 596 solves on LeetCode and 540 on CodeChef. Across both platforms I took part in 118 contests.',links:[['Coding dashboard','#Coding']]},
 {year:2028,when:'Expected graduation',title:'The next chapter',icon:Orbit,body:'My goal is to work as an AI engineer building full-stack applications. My document assistant is one step in that direction.',links:[['DocuChat-RAG',4],['Get in touch','#Contact']]}
] as const
export function Journey({project,certificate}){
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
 const el=root.current!,track=el.querySelector<HTMLElement>('.journeyTrack')!,cards=Array.from(track.querySelectorAll<HTMLElement>('.chapter'))
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0
 function render(){
 frame=0
 const box=track.getBoundingClientRect()
 const offsets=cards.map(c=>c.offsetTop+c.offsetHeight/2)
 const start=offsets[0],end=offsets[offsets.length-1],cursor=reduce.matches?end:innerHeight*.68-box.top
 track.style.setProperty('--first',start+'px')
 track.style.setProperty('--length',(end-start)+'px')
 track.style.setProperty('--fill',String(Math.min(1,Math.max(0,(cursor-start)/(end-start)))))
 cards.forEach((c,i)=>{c.classList.toggle('lit',cursor>=offsets[i]-1);c.classList.toggle('arrive',cursor>=c.offsetTop-100||reduce.matches)})
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(render)}
 const ro=new ResizeObserver(schedule);ro.observe(track);cards.forEach(c=>ro.observe(c))
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);reduce.addEventListener('change',schedule);render()
 return()=>{ro.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);reduce.removeEventListener('change',schedule)}
 },[])
 return <section id="Journey" ref={root}><div className="embers" aria-hidden="true">{Array.from({length:62},(_,n)=><i key={n} style={{left:(n*37%101)+'%',top:(n*59%103)+'%',animationDelay:-n*.83+'s',animationDuration:(6+n%9)+'s'}}/>)}</div>
 <div className="journeyTitle"><small>Career timeline</small><h2>The making of Venkatesh</h2></div>
 <div className="journeyTrack"><div className="beam"/>{milestones.map(({year,when,title,body,links,icon:Icon},i)=><div className="chapter" key={title}>
 <div className="marker"><Icon size={19}/></div>
 <div className="year">{year}</div>
 <article><small>{when}</small><h3>{title}</h3><p>{body}</p><div className="jump">{links.map(([label,to])=>typeof to==='string'&&to.startsWith('#')?<a key={label} href={to}>{label} ↓</a>:<button key={label} onClick={e=>typeof to==='number'?project(to):certificate(Number(to.slice(4)),e.currentTarget)}>{label} ↗</button>)}</div></article>
 </div>)}</div></section>
}
export function Email(){
 const [copied,status]=useState('')
 const address='iamvenkateshvk@gmail.com'
 async function copy(){
 try{await navigator.clipboard.writeText(address);status('Copied')}
 catch{const r=document.createRange();r.selectNodeContents(document.getElementById('emailText')!);const selection=window.getSelection();selection?.removeAllRanges();selection?.addRange(r);status(document.execCommand('copy')?'Copied':'Select and copy the address')}
 }
 return <div className="emailActions"><a className="gmail" href={'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(address)} target="_blank" rel="noopener noreferrer" title="Compose in Gmail"><Mail size={21}/><span id="emailText">{address}</span> ↗</a>
 <div><a href={'mailto:'+address}>Open mail app</a><button onClick={copy} aria-live="polite"><Copy size={14}/>{copied||'Copy email'}</button></div></div>
}
