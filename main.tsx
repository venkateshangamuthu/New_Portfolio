import {Journey,Email} from './Journey'
import {Sound,DialogMute,cue} from './Sound'
import Coding from './Coding'
import Questions from './Questions'
import Skills from './Skills'
import Gallery from './Gallery'
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
const portrait='./portrait.png', resume='./Venkatesh.pdf'
const git='https://github.com/venkateshangamuthu', linked='https://www.linkedin.com/in/venkateshangamuthu/'
const profiles=['Recruiter','Developer','AI Enthusiast','Explorer']
const projects=[
 ['AI Interview Coach','Voice & feedback','React · Node.js · Express · MongoDB · Gemini','Practice technical, HR or behavioural interviews by voice. Each answer shapes the next question. After the session, review model answers and download a PDF scorecard.','AI-Interview-coach','#ff374e'],
 ['Repo-DNA','Code intelligence','Python · Tree-sitter · Pytest','Inspect the structure of a codebase through its dependency graph. The analyser flags circular dependencies and architecture violations. I tested it on Flask, Express and NestJS.','Repo-DNA','#7f70ff'],
 ['TalentPulse AI','HR intelligence','React · Gemini · RAG · n8n','A team project that turns résumés into skill profiles and suggests internal roles. My focus was the frontend, helping users explore skill gaps and career recommendations.','talentpluse-Ai','#13baa9'],
 ['Entity Resolution','Amazon ML Challenge','Machine learning · Entity matching','We explored how to identify records that refer to the same entity despite differences in the input data. Our team ranked 1,219th in the Amazon ML Challenge.','amazon-ml-entity-resolution','#f48b33'],
 ['DocuChat-RAG','Retrieval & generation','Python · Streamlit · RAG','Ask questions about a PDF. The app retrieves relevant passages and supplies them to the language model as context. I tested this workflow with my own book, Your First Digital Product.','DocuChat-RAG','#428afa'],
["E-Kart","E-commerce","Full-stack development · REST APIs","An online shopping application connecting the storefront to product data and account authentication.","E-COMMERCE","#bb4fe5"],
["CareConnect","Social impact","Donor matching · AI chatbot","Connects donors with orphanages and offers chatbot support for questions about donating.","CareConnect","#cf345f"],
["ParentPlus","Elderly care","Care coordination · Hospital assistance","An elderly-care platform for coordinating support and hospital assistance for older adults.","Parentplus","#2a97bb"]
]

const chapters=['Work','Story','Journey','Skills','Coding','Highlights','Certificates','Contact']
const order=[[0,2,1,4,5,6,7,3],[1,0,4,5,2,3,6,7],[4,2,3,0,1,6,5,7],[2,1,0,4,3,5,6,7]]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function Title(){return <svg className="title" viewBox="0 0 1000 185" role="img" aria-label="Venkatesh"><text x="500" y="173" textAnchor="middle" textLength="992" lengthAdjust="spacingAndGlyphs" fill="currentColor" fontFamily="Impact, Haettenschweiler, sans-serif" fontSize="210" fontWeight="900" letterSpacing="8">VENKATESH</text></svg>}
function Mark(){return <svg width="52" height="32" viewBox="0 0 60 36" aria-label="VA"><path fill="#ff243c" d="M0 1h10l9 22L29 1h10L23 35h-9zm29 34L44 3l15 32H48l-4-11-5 11z"/></svg>}
function Play(){return <svg width="17" height="18" viewBox="0 0 16 18"><path fill="currentColor" d="M2 1v16l13-8z"/></svg>}
function Atmosphere(){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const c=canvas.current!,ctx=c.getContext('2d')!;let frame=0
 const seeds=Array.from({length:180},()=>[Math.random(),Math.random(),Math.random()])
 function draw(t=0){if(c.width!==c.clientWidth||c.height!==c.clientHeight){c.width=c.clientWidth;c.height=c.clientHeight}
 ctx.clearRect(0,0,c.width,c.height)
 for(const [x,y,z] of seeds){ctx.fillStyle='rgba(255,'+(70+z*80)+',80,'+(.16+.6*z)+')';ctx.fillRect((x*c.width+t*z*.008)%c.width,((y-t*(z+0.4)/42000)%1+1)%1*c.height,1.6*z+.4,z*2+.5)}
 if(!motion.matches)frame=requestAnimationFrame(draw)}
 draw();return()=>cancelAnimationFrame(frame)},[])
 return <div className="atmos" aria-hidden="true"><div className="sun"/><canvas ref={canvas}/></div>
}
function Poster({id}:{id:number}){
 id=id%5
 return <svg className="art" viewBox="-150 -110 300 220" aria-hidden="true">{Array.from({length:40},(_,i)=>{
 const t=i/40
 return id===0?<path key={i} d={'M-145 '+(i-20)+' Q-80 '+(-180*Math.sin(t*4))+' 0 0 T145 '+(20-i)}/>:
 <ellipse key={i} rx={id===1?38+i:96-i*.7} ry={id===2?32:48} cx={id===3?Math.sin(t*6.28)*42:0} cy={id===4?i*2.9-58:0} transform={'rotate('+[0,i*4,35+i*2,i*9,-24][id]+')'}/>
 })}</svg>
}
function Still({id}:{id:number}){return <div aria-hidden="true" className="still" data-project={id} style={{backgroundPosition:(id%2)*100+'% '+Math.floor(id/2)*100/3+'%'}}/>}
function App(){
 const certificates=useRef(null)
 function showProject(id:number){select(id);modal.current!.showModal();modal.current!.scrollTop=0;cue('project')}
 const qa=useRef<HTMLDialogElement>(null)
 const [scene,setScene]=useState(0),[profile,setProfile]=useState(0),[selected,select]=useState(0)
 const modal=useRef<HTMLDialogElement>(null),rail=useRef<HTMLDivElement>(null),busy=useRef(false)
 function change(next:number,p=profile){
 if(busy.current)return;busy.current=true
 cue(next===0?'intro':next===2&&scene===1?'profile':'transition',p)
 const cut=document.getElementById('cut')!
 const swap=()=>{if(location.hash)history.replaceState(null,"",location.href.split("#")[0]);setProfile(p);setScene(next);window.scrollTo({top:0,behavior:'instant'});busy.current=false}
 if(motion.matches){swap();return}
 cut.animate([{transform:'translateX(-110%)'},{transform:'translateX(0)'}],{duration:400,easing:'cubic-bezier(.66,0,.28,1)',fill:'forwards'}).onfinish=()=>{
 swap();cut.animate([{transform:'translateX(0)'},{transform:'translateX(110%)'}],{duration:590,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'})}
 }
 useEffect(()=>{if(scene!==2)return
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.06})
 document.querySelectorAll('section').forEach(s=>io.observe(s));return()=>io.disconnect()},[scene])
 const [auto,setAuto]=useState(!motion.matches)
 useEffect(()=>{
 const el=rail.current
 if(!el||scene!==2||!auto)return
 let direction=1,last=performance.now(),active=false
 const watch=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;last=performance.now()},{threshold:.4})
 watch.observe(el)
 const timer=setInterval(()=>{
 if(!active||document.hidden||modal.current?.open||el.matches(':hover,:focus-within,:active')){last=performance.now();return}
 if(performance.now()-last<3400)return
 last=performance.now()
 if(el.scrollLeft+el.clientWidth>=el.scrollWidth-3)direction=-1
 if(el.scrollLeft<3)direction=1
 el.scrollBy({left:direction*(el.children[0].getBoundingClientRect().width+16),behavior:'smooth'})
 },180)
 return()=>{clearInterval(timer);watch.disconnect()}
 },[scene,auto,profile])
 const item=projects[selected]
 return <><div id="cut"/><header><button aria-label="Replay intro" onClick={()=>change(0)}><Mark/></button>
 {scene===2&&<nav>{chapters.map(c=><a href={'#'+c} key={c}>{c}</a>)}</nav>}
 <aside><Sound scene={scene}/>
 {scene<2?<button onClick={()=>change(2,0)}>Skip intro <b>»</b></button>:<button onClick={()=>change(1)}>{profiles[profile]} ▾</button>}</aside></header>
 {scene===0?<main className="intro">
 <Atmosphere/><div className="billing"><small>AI Engineering <em/> Full Stack Development</small><Title/><div className="glint"/></div>
 <img className="portrait" src={portrait} alt="Venkatesh A"/>
 <div className="play"><button className="primary" onClick={()=>change(1)}><Play/> Play my story</button></div>
 <footer><span>Coimbatore, IN</span><span>Portfolio &nbsp; / &nbsp; 2026</span></footer>
 </main>:scene===1?<main className="chooser"><small>Choose a perspective</small><h1>Who’s watching?</h1><div className="profiles">{profiles.map((p,i)=><button key={p} style={{'--tone':projects[i][5],animationDelay:i*90+'ms'} as React.CSSProperties} onClick={e=>{if(!motion.matches)e.currentTarget.animate([{transform:"scale(1)"},{transform:"scale(1.28)",opacity:0,filter:"blur(6px)"}],{duration:400,fill:"forwards"});change(2,i)}}><div><Poster id={i}/><strong>{['R','</>','AI','✦'][i]}</strong></div>{p}</button>)}</div><button className="back" onClick={()=>change(0)}>← Back to intro</button></main>:
 <main className="home"><div className="hero"><Atmosphere/><img src={portrait} alt="Venkatesh A"/><div className="copy"><small>Venkatesh A &nbsp; / &nbsp; Developer</small><Title/>
 <p>{['I build AI applications and full-stack tools. I’m studying Computer Science and Business Systems at KIT, Coimbatore.','I build APIs, interfaces and developer tools. Repo-DNA explores how the pieces of a codebase fit together.','I build AI tools that work with documents, résumés and conversations. Start with my PDF question-answering app.','From competitive programming to AI products, explore what I’ve built and what I’m learning.'][profile]}</p>
 <div className="actions"><a className="primary" href="#Work"><Play/>Explore work</a><a className="secondary" download="Venkatesh.pdf" href={resume}>Résumé ↓</a><button className="ask" onClick={()=>qa.current!.showModal()}>Ask Venkatesh ↗</button></div></div></div>
 <section id="Work"><div className="row"><h2>Featured projects</h2><div><button className="auto" aria-label={auto?"Pause projects":"Play projects"} onClick={()=>setAuto(v=>!v)}>{auto?"Ⅱ Pause":"▷ Play"}</button>{[-1,1].map(n=><button key={n} aria-label={n===1?'Next projects':'Previous projects'} onClick={()=>{setAuto(false);rail.current!.scrollBy({left:n*rail.current!.clientWidth*.7,behavior:motion.matches?'instant':'smooth'})}}>{n===1?'→':'←'}</button>)}</div></div>
 <div className="rail" ref={rail}>{order[profile].map((id,i)=><button className="card" key={id} style={{'--tone':projects[id][5]} as React.CSSProperties} onClick={()=>showProject(id)}><Still id={id}/><small>0{i+1} &nbsp; / &nbsp; {projects[id][1]}</small><strong>{projects[id][0]}</strong><span>↗</span></button>)}</div></section>
 <section id="Story"><small>Behind the work</small><h2>My story</h2><div className="grid"><article><h3>KIT, Coimbatore</h3><small>2024 – 2028 · CGPA 8.45</small><p>I’m pursuing a B.Tech in Computer Science and Business Systems. I enjoy following a feature all the way from the interface to the API and database.</p></article><article><h3>Learnlogicify Technologies</h3><small>Full Stack Development Intern · Dec 2025</small><p>I built responsive interfaces with HTML, CSS and JavaScript, worked with Git and GitHub, and helped the team test and debug client-facing modules.</p></article></div></section>
 <Journey project={showProject} certificate={(id,el)=>certificates.current?.(id,el)}/><Skills/><Coding/>
 <section id="Highlights"><h2>Top moments</h2><div className="grid stats">{[['100 days','LeetCode badge · 2026'],['2★','CodeChef peak · Div 3'],['Finalist','36-hour innovation hackathon'],['1,219','Team rank · Amazon ML Challenge']].map(([n,t])=><article key={n}><strong>{n}</strong><p>{t}</p></article>)}</div>
 <h3>NPTEL · Elite + Silver</h3><p>Programming in Java · 78% · 2025<br/>Cloud Computing · 78% · 2026</p></section><Gallery opener={certificates}/>
 <section id="Contact"><small>End credits</small><h2>To be continued.</h2><Email/><div className="actions"><a href={git}>GitHub ↗</a><a href={linked}>LinkedIn ↗</a><button onClick={()=>change(0)}>Replay ↺</button></div></section>
 <dialog className="answers" ref={qa} aria-label="Ask Venkatesh" onClick={e=>{if(e.target===qa.current)qa.current.close()}}><DialogMute/><Questions projects={projects} close={()=>qa.current!.close()}/></dialog>
 <dialog className="feature" ref={modal} aria-label={item[0]} onClick={e=>{if(e.target===modal.current)modal.current.close()}}><DialogMute/><article><button className="close" aria-label="Close" onClick={()=>modal.current!.close()}>×</button><div className="cover"><Still id={selected}/></div><small>{item[1]}</small><h2>{item[0]}</h2><p>{item[3]}</p><p>{item[2]}</p><a className="primary" target="_blank" rel="noreferrer" href={git+(item[4]?'/'+item[4]:'')}>{item[4]?'View on GitHub':'GitHub profile'} ↗</a></article></dialog></main>}
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
