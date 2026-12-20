import React,{useRef,useEffect,useState} from 'react'
import {ChefHat,Github,Award,Flame,Trophy,ArrowUpRight} from 'lucide-react'
const lc='https://leetcode.com/u/kit28csbs059/',cc='https://www.codechef.com/users/kit28csbs059',gh='https://github.com/venkateshangamuthu'
const split=[['Easy',349,'#43d6bb'],['Medium',230,'#ffb434'],['Hard',17,'#ff5268']] as const
// Relative positions traced from the visible LeetCode chart. No inferred numeric ratings.
const trace='0,35 12,39 22,41 31,40 42,43 64,44 82,45 93,49 103,49 113,43 124,39 145,40 155,38 165,35 175,35 185,32 206,26 216,28 227,24 247,20 257,21 268,24 278,25 288,21 298,20 309,23 320,22 331,21 341,19 351,23 362,22 381,19 393,20 403,20 422,15 433,17 442,17'
// Week index from left and green intensity, transcribed from the GitHub profile.
const levels=[
'31:3 34:2 39:1 40:2 45:1 46:1 47:1 48:1 49:1 50:1',
'21:1 31:1 40:3 42:2 44:1 45:1 46:1 47:1 48:1 49:1',
'0:1 21:1 39:1 40:2 41:1 45:1 46:1 47:1 48:1 50:1 51:1',
'0:1 2:1 22:1 29:1 31:2 39:3 40:1 41:2 42:1 45:1 46:1 47:1 48:1',
'21:2 22:1 35:1 39:1 41:4 45:1 46:1 47:1 48:1 49:1',
'29:1 32:1 40:2 41:1 45:1 46:1 47:1 48:1 49:1',
'0:1 8:1 36:3 38:4 45:1 46:1 47:1 48:2 49:1 51:1'
].map(s=>Object.fromEntries(s.split(' ').map(x=>x.split(':'))))
function Count({value}:{value:number}){
 const ref=useRef<HTMLSpanElement>(null)
 useEffect(()=>{let frame=0;const el=ref.current!
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return
 io.disconnect();const start=performance.now()
 function draw(now:number){const t=Math.min(1,(now-start)/1150);el.textContent=Math.round(value*(1-(1-t)**3)).toLocaleString('en-US');if(t<1)frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw)})
 io.observe(el);return()=>{io.disconnect();cancelAnimationFrame(frame)}},[value])
 return <span ref={ref}>{value.toLocaleString('en-US')}</span>
}
export default function Coding(){
 const [active,set]=useState(-1)
 return <section id="Coding"><small>Competitive programming · 20 Dec 2026</small><h2>Problem solving</h2>
 <div className="numbers">{[[1136,'Problems solved'],[118,'Contests attended'],[36,'Day streak · LeetCode'],[254,'GitHub contributions']].map(([n,label])=><div key={label}><Count value={Number(n)}/>{label}</div>)}</div>
 <div className="boards">
 <article className="board leet"><a href={lc} target="_blank" rel="noreferrer"><svg width="28" height="30" viewBox="0 0 28 30" fill="none" strokeLinecap="round" strokeWidth="3.5"><path stroke="#ffad21" d="M18 2 5 15Q2 18 6 22L10 26Q15 30 21 24"/><path stroke="white" d="M5 15 10 10Q15 5 22 12M13 18H26"/></svg>LeetCode<ArrowUpRight/></a>
 <h3><Count value={596}/> solved</h3><p>1,673 rating · Top 16.49% · 52 contests</p>
 <div className="difficulty"><div className="ring"><svg viewBox="0 0 112 112">{split.map(([label,n,color],i)=><circle key={label} cx="56" cy="56" r="48" pathLength="596" fill="none" stroke={color} strokeWidth={active===i?12:8} strokeDasharray={(n-4)+' 596'} strokeDashoffset={-[0,349,579][i]} opacity={active===-1||active===i?1:.25}/>)}</svg><b>{active<0?'596':(100*split[active][1]/596).toFixed(1)+'%'}</b></div>
 <div>{split.map(([label,n,color],i)=><button key={label} style={{color}} onClick={()=>set(active===i?-1:i)} aria-pressed={active===i}>{label}<b>{n}</b></button>)}</div></div>
 <small>Rating trend · 2025–26</small>
 <svg className="trend" viewBox="0 0 514 65" role="img" aria-label="LeetCode rating dipped early and then rose to 1673. Approximate trend traced from profile."><path d="M0 16H514M0 36H514M0 56H514" stroke="#ffffff18"/><polyline points={trace} fill="none" stroke="#ffb434" strokeWidth="3" pathLength="1"/><circle cx="514" cy="11" r="4" fill="#ffb434"/><text x="454" y="22" fontSize="17" fill="white">1,673</text></svg>
 <p>Approximate trend from profile · 943 submissions in the past year</p></article>
 <article className="board chef"><a href={cc} target="_blank" rel="noreferrer"><ChefHat size={30}/>CodeChef<ArrowUpRight/></a>
 <h3><Count value={540}/> solved</h3><p>66 contests · India rank 44,117</p>
 <div className="rank"><Trophy size={35}/><div><small>Highest rating</small><strong>1,430</strong></div><b>2★ · Div 3</b></div>
 <small>Rating comparison</small>
 {[[1393,'Current · 1★ Div 4'],[1430,'Peak · 2★ Div 3']].map(([score,label])=><div className="bar" key={score}>{label}<b>{score}</b><div><i style={{width:(Number(score)/1500*100)+'%'}}/></div></div>)}
 <p>Global rank 46,287</p></article></div>
 <div className="medals"><span><Award/>LeetCode · 100 Days 2026</span><span><Flame/>163 active days on LeetCode</span><span><Trophy/>CodeChef · 2★ peak</span></div>
 <article className="board activity"><a href={gh} target="_blank" rel="noreferrer"><Github/>GitHub<ArrowUpRight/></a><p>254 contributions in the past year · Dec 2025 – Dec 2026</p>
 <div className="calendar">{Array.from({length:53},(_,x)=><div key={x}>{levels.map((row,y)=>{const k=Number(row[x]||0);return <i key={y} title={['None','Low','Moderate','High','Highest'][k]+' activity'} style={{background:['#202328','#10482d','#208745','#36b755','#76e683'][k],visibility:x===52&&y>0?'hidden':'visible'}}/>})}</div>)}</div>
 <div className="months">{'Dec Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').map((m,i)=><span key={i}>{m}</span>)}</div></article></section>
}
