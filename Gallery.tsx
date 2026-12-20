import {DialogMute,cue} from './Sound'
import React,{useRef,useState,useEffect} from 'react'
import assets from './assets.json'
const courses=[
['Relational to Document Model','MongoDB','14 Jul 2026'],
['Schema Patterns and Anti-patterns','MongoDB','14 Jul 2026'],
['Memory for AI Applications','MongoDB','14 Jul 2026'],
['Voyage AI with MongoDB','MongoDB','14 Jul 2026'],
['Cloud Computing','NPTEL','Jul – Oct 2026'],
['Official Pretest: AWS Certified Cloud Practitioner','AWS Training','04 Nov 2026'],
['Cloud Foundations','AWS Academy','23 Oct 2026','https://www.credly.com/go/ldVQZ4mL'],
['CCNA: Introduction to Networks','Cisco','21 Jul 2026'],
['Networking Essentials','Cisco','07 Jul 2026'],
['Data Analytics Essentials','Cisco','03 Jun 2026'],
['Apply AI: Analyze Customer Reviews','Cisco','19 Jun 2026'],
['Introduction to Data Science','Cisco','19 Jun 2026'],
['Networking Basics','Cisco','02 Jun 2026'],
['Programming in Java','NPTEL','Jul – Oct 2025']]
const ids=[7,6,2,13,10,3,9,5,0,8,4,1,11,12].filter(n=>assets[n])
function visual(id:number){return <img src={assets[id].jpg} alt={courses[id][0]} draggable={false}/>}
export default function Gallery({opener}){
 const track=useRef<HTMLDivElement>(null),modal=useRef<HTMLDialogElement>(null),stage=useRef<HTMLDivElement>(null),origin=useRef<HTMLButtonElement>(null)
 const [index,setIndex]=useState(0),[zoom,setZoom]=useState(1),[paused,pause]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches)
 const shift=useRef(0),drag=useRef<number|null>(null),hold=useRef(false),moved=useRef(false)
 React.useImperativeHandle(opener,()=> (id:number,el:HTMLButtonElement)=>{
 const k=ids.indexOf(id);if(k<0)return
 origin.current=el;setIndex(k);setZoom(1);modal.current!.showModal();cue('zoom');requestAnimationFrame(()=>fly())
 })
 const id=ids[index],info=courses[id]
 useEffect(()=>{let frame=0,last=performance.now();const el=track.current!
 function tick(t:number){
 const width=el.scrollWidth/2
 if(!paused&&!modal.current?.open&&!hold.current&&drag.current===null&&!el.matches(':focus-visible, :has(:focus-visible)'))shift.current+=Math.min(50,t-last)*.038
 last=t;shift.current=(shift.current%width+width)%width
 el.style.transform='translate3d('+(shift.current-width)+'px,0,0)'
 frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[paused])
 const time=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?0:600
 function fly(back=false){
 const a=(origin.current!.querySelector('.preview')||origin.current!).getBoundingClientRect(),b=stage.current!.getBoundingClientRect()
 const start={transform:'translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+a.width/b.width+')',opacity:.55}
 const end={transform:'none',opacity:1}
 const animation=stage.current!.animate(back?[end,start]:[start,end],{duration:time()*(back?.6:1),easing:'cubic-bezier(.22,.82,.19,1)'})
 if(back)animation.onfinish=()=>modal.current?.close()
 }
 function close(){cue('back');setZoom(1);fly(true)}
 function step(n:number){cue('page');setZoom(1);setIndex(i=>(i+n+ids.length)%ids.length)}
 return <section id="Certificates"><div className="row"><h2>Certificates</h2><button onClick={()=>pause(!paused)}>{paused?'▷ Play':'Ⅱ Pause'}</button></div>
 <div className="window" onPointerEnter={e=>{hold.current=e.pointerType==='mouse'}} onPointerLeave={()=>hold.current=false}
 onPointerDown={e=>{drag.current=e.clientX;moved.current=false}}
 onPointerMove={e=>{if(drag.current===null)return;let dx=e.clientX-drag.current;if(Math.abs(dx)>4||moved.current){moved.current=true;e.currentTarget.setPointerCapture(e.pointerId);shift.current+=dx;drag.current=e.clientX}}}
 onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
 <div className="film" ref={track}>{[...ids,...ids].map((n,k)=><button key={k} tabIndex={k<ids.length?-1:0} aria-hidden={k<ids.length} onFocus={e=>{if(e.target.matches(':focus-visible')){shift.current=-(k%ids.length)*(e.currentTarget.offsetWidth+20);e.currentTarget.parentElement!.parentElement!.scrollLeft=0}}}
 onClick={e=>{if(moved.current&&e.detail)return;origin.current=e.currentTarget;setIndex(k%ids.length);setZoom(1);modal.current!.showModal();cue('zoom');requestAnimationFrame(()=>fly())}}>
 <span className="preview">{visual(n)}</span><small>{courses[n][1]}</small>{courses[n][0]}</button>)}</div></div>
 <dialog className="cinema" ref={modal} aria-label="Certificate viewer" onClick={e=>{if(e.target===modal.current)close()}} onCancel={e=>{e.preventDefault();close()}} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>
 <DialogMute/><button className="close" onClick={close} aria-label="Close certificate">×</button>
 <div className="screen" ref={stage}><div key={id} style={{width:zoom*100+'%',height:zoom*100+'%'}}>{visual(id)}</div></div>
 <div className="controls"><small>{info[1]} · {info[2]} · {index+1} / {ids.length}</small><h3>{info[0]}</h3>
 <div><button aria-label="Previous certificate" onClick={()=>step(-1)}>←</button>
 {assets[id]&&<><button aria-label="Zoom out" onClick={()=>{if(zoom>1)cue('out');setZoom(Math.max(1,zoom-.5))}}>−</button><button aria-label="Zoom in" onClick={()=>{if(zoom<3)cue('in');setZoom(Math.min(3,zoom+.5))}}>+</button><a download={info[0]+'.pdf'} href={assets[id].pdf}>PDF ↓</a></>}
 {info[3]&&<a href={info[3]} target="_blank" rel="noreferrer">Credly ↗</a>}
 <button aria-label="Next certificate" onClick={()=>step(1)}>→</button></div></div>
 </dialog></section>
}
