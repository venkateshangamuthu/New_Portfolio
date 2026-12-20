import React,{useState} from 'react'
import {Search} from 'lucide-react'
const topics=[
 ['What did you do during your internship?','At Learnlogicify Technologies in December 2025, I built responsive interfaces with HTML, CSS and JavaScript. I also used Git and GitHub and helped test and debug client-facing features.','Story','experience work intern'],
 ['Which AI projects use retrieval?','DocuChat-RAG searches a PDF for passages related to a question. TalentPulse AI uses retrieval to support HR recommendations. I worked on the TalentPulse frontend.','Work','rag artificial intelligence machine learning'],
 ['What is your tech stack?','I use Java and Spring Boot, React, Node.js and Express, with MySQL and MongoDB. I also use Python for document processing and code analysis.','Skills','skills tools programming languages frameworks backend database frontend'],
 ['Where do you study?','I’m pursuing a B.Tech in Computer Science and Business Systems at KIT, Coimbatore (2024–2028). My CGPA is 8.45 out of 10.','Story','education college degree graduation university'],
 ['How do you practise problem solving?','I have solved 596 problems on LeetCode and 540 on CodeChef. My LeetCode rating is 1,673 and my peak CodeChef rating is 1,430.','Coding','competitive programming coding algorithms dsa achievements'],
 ['What certifications have you earned?','My certificates include NPTEL Programming in Java and Cloud Computing, both with 78%, plus coursework from Cisco, AWS and MongoDB.','Certificates','nptel certificate courses training'],
 ['How can I reach you?','Email me at iamvenkateshvk@gmail.com or visit my LinkedIn profile in the contact section.','Contact','contact email hire linkedin github']]
export default function Questions({projects,close}){
 const [query,setQuery]=useState('')
 const rows=[...topics,...projects.map(([name,category,tech,desc])=>['How does '+name+' work?',desc+' '+tech,'Work',category])]
 const words=(t:string)=>t.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>1&&!('a an and are at co did do does for from how in is it me my of on tell the to what where which with you your about have can his he'.split(' ').includes(w)))
 const q=words(query)
 const hits=rows.map(([title,answer,link,tags])=>({title,answer,link,score:q.reduce((n,w)=>n+(words(title+' '+tags).some(t=>t.startsWith(w))?3:words(answer).some(t=>t.startsWith(w))?1:0),0)})).filter(x=>!q.length||x.score).sort((a,b)=>b.score-a.score)
 return <article><button className="close" aria-label="Close answers" onClick={close}>×</button><small>Offline portfolio search</small><h2>Ask Venkatesh</h2>
 <label><Search size={18}/><input type="search" aria-label="Search answers" placeholder="Try RAG, Java or internship" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <p>Search answers from my résumé and projects.</p>
 <div key={query}>{hits.map(({title,answer,link},i)=><details key={title} open={i===0&&!!query}><summary>{title}</summary><p>{answer}</p><a href={'#'+link} onClick={close}>Explore {link.toLowerCase()} →</a></details>)}
 {!hits.length&&<p>No matching answer. <a href="#Contact" onClick={close}>Contact me directly →</a></p>}</div></article>
}
