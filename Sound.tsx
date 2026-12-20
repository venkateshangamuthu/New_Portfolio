import React,{useEffect,useRef,useState,useSyncExternalStore} from 'react'
import {SlidersHorizontal,Volume2,VolumeX} from 'lucide-react'
type Cue='intro'|'transition'|'profile'|'project'|'zoom'|'back'|'page'|'in'|'out'
let ctx:AudioContext,master:GainNode,air:AudioBuffer,room:GainNode
let active=false,ambience=false,volume=.55,unsupported=false
let drones:OscillatorNode[]=[]
const listeners=new Set<()=>void>()
const subscribe=(fn:()=>void)=>{listeners.add(fn);return ()=>{listeners.delete(fn)}}
function notify(){listeners.forEach(fn=>fn())}
function noise(length:number,channels:number){
 const buf=ctx.createBuffer(channels,Math.ceil(ctx.sampleRate*length),ctx.sampleRate)
 for(let j=0;j<channels;j++){
 const data=buf.getChannelData(j)
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(channels===2?(1-i/data.length)**3:1)
 }
 return buf
}
function init(){
 if(ctx)return
 ctx=new AudioContext()
 master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination)
 air=noise(1.5,1)
 const reverb=ctx.createConvolver();reverb.buffer=noise(1.75,2)
 room=ctx.createGain();room.gain.value=.24;room.connect(reverb).connect(master)
}
function level(){if(ctx)master.gain.setTargetAtTime(active&&!document.hidden?volume:0,ctx.currentTime,.009)}
function pad(){
 if(!ctx)return
 const t=ctx.currentTime
 for(const o of drones)o.stop(t+.65)
 drones=[]
 if(!active||!ambience||document.hidden)return
 const bus=ctx.createGain();bus.gain.value=0;bus.gain.setTargetAtTime(1,t,.65);bus.connect(master)
 const voices:OscillatorNode[]=[]
 for(const [i,f] of [73.42,110,146.83,220.16,329.63,369.99].entries()){
 const o=ctx.createOscillator(),g=ctx.createGain(),lfo=ctx.createOscillator(),depth=ctx.createGain(),pan=ctx.createStereoPanner()
 pan.pan.value=(i%2?1:-1)*i*.12
 o.frequency.value=f;g.gain.value=.021/(1+i*.56);lfo.frequency.value=.031+i*.009;depth.gain.value=g.gain.value*.72
 lfo.connect(depth).connect(g.gain);o.connect(g).connect(pan).connect(bus)
 o.start();lfo.start();voices.push(o,lfo)}
 drones=voices
 stopPad=()=>{bus.gain.setTargetAtTime(0,ctx.currentTime,.09)}
}
let stopPad=()=>{}
function refresh(){level();stopPad();pad();notify()}
function toggle(opening=false){
 if(unsupported)return
 try{init();active=!active
 if(active)ctx.resume().catch(()=>{active=false;refresh()})
 refresh()
 if(active)cue(opening?'intro':'in')
 }catch{unsupported=true;active=false;notify()}
}
function visibility(){refresh()}
document.addEventListener('visibilitychange',visibility)
window.addEventListener('keydown',e=>{
 if(e.key.toLowerCase()==='m'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!(e.target as HTMLElement)?.closest?.('input:not([type=checkbox]):not([type=range]),textarea,[contenteditable]'))toggle(!!document.querySelector('.intro'))
})
function shape(node:AudioNode,time:number,attack:number,life:number,peak:number,position:number){
 const g=ctx.createGain(),p=ctx.createStereoPanner()
 g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(peak,time+attack);g.gain.exponentialRampToValueAtTime(.00002,time+life)
 p.pan.value=position;node.connect(g).connect(p);p.connect(master);p.connect(room)
}
export function cue(kind:Cue,index=0){
 if(!active||!ctx||document.hidden)return
 const now=ctx.currentTime+.008
 function note(hz:number,at:number,duration:number,gain:number,end=hz,attack=.014,pan=0){
 const o=ctx.createOscillator(),t=now+at
 o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+duration*.66)
 shape(o,t,attack,duration,gain,pan);o.start(t);o.stop(t+duration+.01)
 }
 function sweep(from:number,to:number,duration:number,at=0,peak=.078){
 const source=ctx.createBufferSource(),band=ctx.createBiquadFilter(),t=now+at
 source.buffer=air;band.type='bandpass';band.Q.value=1.45;band.frequency.setValueAtTime(from,t);band.frequency.exponentialRampToValueAtTime(to,t+duration*.77)
 source.connect(band);shape(band,t,duration*.46,duration,peak,0);source.start(t);source.stop(t+duration)
 }
 switch(kind){
 case 'intro':
 sweep(190,3600,.98,0,.16)
 note(154,.36,1.5,.24,48,.035)
 note(73.42,.4,2.4,.16)
 ;[146.83,220,329.63,554.37,587.33].forEach((f,i)=>note(f,.42+i*.135,2.45-i*.19,.105/(1+i*.33),f,.055,(i-2)*.23))
 break
 case 'transition':sweep(350,2200,.64);note(220,.16,.63,.089,110);break
 case 'profile':{
 const f=[293.66,329.63,440,493.88][index]||293.66
 note(f,0,.43,.094);note(f*1.5,.075,.52,.054);sweep(1400,300,.4,.05,.044);break}
 case 'project':sweep(320,2450,.45);note(163,.09,.68,.15,68);note(220,.16,.68,.067);note(329.63,.22,.72,.052);break
 case 'zoom':sweep(240,4000,.62,0,.115);note(185,0,.46,.058,370,.115);note(739.99,.34,.64,.04);break
 case 'back':sweep(1800,220,.36);note(330,0,.34,.04,165);break
 case 'page':sweep(460,2050,.23,0,.075);break
 case 'in':case 'out':note(kind==='in'?493.88:369.99,0,.21,.06);break
 }
}
function useAudio(){useSyncExternalStore(subscribe,()=>[active,ambience,volume,unsupported].join(':'))}
export function DialogMute(){
 useAudio()
 return <button className="dialogMute" aria-label={active?'Mute all audio':'Enable sound'} onClick={()=>toggle()}>{active?<Volume2 size={18}/>:<VolumeX size={18}/>}</button>
}
export function Sound({scene}:{scene:number}){
 useAudio()
 const [open,setOpen]=useState(false),ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{function outside(e:Event){if(!ref.current?.contains(e.target as Node))setOpen(false)}
 document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[])
 return <div ref={ref} className="audioTools" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setOpen(false)}}>
 <button className={'sound '+(active?'playing':'')} aria-label="Sound" aria-pressed={active} title="Toggle all audio (M)" onClick={()=>toggle(scene===0)}><span>{[6,14,20,11,7].map((h,i)=><i key={i} style={{height:h,animationDelay:-i*.15+'s'}}/>)}</span>{unsupported?'Unavailable':active?'Sound on':'Sound off'}</button>
 <button className="mixer" aria-label="Audio settings" aria-expanded={open} onClick={()=>setOpen(!open)}><SlidersHorizontal size={16}/></button>
 {open&&<div className="audioMenu"><small>Audio settings</small>
 <label>Volume <output>{Math.round(volume*100)}%</output></label>
 <input type="range" aria-label="Volume" min="0" max="100" value={Math.round(volume*100)} onChange={e=>{volume=Number(e.target.value)/100;level();notify()}}/>
 <label>Background ambience<input type="checkbox" checked={ambience} onChange={()=>{ambience=!ambience;refresh()}}/></label>
 <button onClick={()=>{if(!active)toggle(true);else cue('intro')}}>▶ Play opening sound</button>
 <p>{active?'M toggles all audio':'Sound is off · M to enable'}</p></div>}
 </div>
}
