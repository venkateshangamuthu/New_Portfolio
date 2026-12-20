import React from 'react'
import {Coffee,Braces,Terminal,Code2,FileJson,Atom,PanelsTopLeft,Paintbrush,Wind,Leaf,Server,Route,Plug,Database,Layers,Sparkles,BookOpenText,Network,Workflow,GitBranch,Github,Container,NotebookPen,ChartColumn,Boxes,Waypoints,ShieldCheck,TestTube2,Globe,FileCode} from 'lucide-react'
const groups=[
['Languages','Writing programs and solving problems','#ff886c',[
[Coffee,'Java','Object-oriented design and backend services'],
[Braces,'C++','Competitive programming and algorithms'],
[Terminal,'C','Pointers, memory and control flow'],
[FileJson,'JavaScript','Interactive interfaces and API calls'],
[Code2,'Python','Document processing and code analysis']]],
['Frontend','Building interfaces for different screens','#66cfff',[
[Atom,'React','Reusable components and state management'],
[PanelsTopLeft,'HTML','Semantic structure and forms'],
[Paintbrush,'CSS','Responsive layouts and animation'],
[Wind,'Tailwind CSS','Utility classes for consistent styling']]],
['Backend & data','Moving data from a request to storage','#64dcaa',[
[Leaf,'Spring Boot','Java services and controllers'],
[Server,'Node.js','Server-side JavaScript'],
[Route,'Express','Routing and middleware'],
[Plug,'REST APIs','Connecting clients and services'],
[Database,'MySQL','Relational tables and SQL queries'],
[Layers,'MongoDB','Document storage for interview sessions']]],
['AI applications','From document search to generated feedback','#be9aff',[
[Sparkles,'Gemini API','Adaptive interview questions and feedback'],
[BookOpenText,'RAG','Answering questions with retrieved passages'],
[Network,'Embeddings','Matching text by semantic similarity'],
[Workflow,'n8n','Connecting steps in automated workflows']]],
['Developer tools','Version control, analysis and testing','#ffbf65',[
[GitBranch,'Git','Branches, commits and merges'],
[Github,'GitHub','Hosting projects and collaborating on code'],
[Container,'Docker','Packaging applications in containers'],
[NotebookPen,'Google Colab','Running Python notebooks'],
[ChartColumn,'Kaggle','Working with datasets and ML challenges'],
[FileCode,'Tree-sitter','Parsing source code for Repo-DNA'],
[TestTube2,'Pytest','Testing repository analysis logic']]],
['Foundations','Principles behind the applications','#fb879f',[
[Waypoints,'Data structures','Choosing the right way to organise data'],
[Boxes,'OOP','Classes, interfaces and encapsulation'],
[Globe,'Networking','Protocols and client-server communication'],
[ShieldCheck,'Authentication','JWT-based interview sessions']]]]
export default function Skills(){
 return <section id="Skills"><small>Inside the toolkit</small><h2>Skills & tools</h2>
 <div className="skillChapters">{groups.map(([name,sub,color,entries],n)=><div key={name} className="skillGroup" style={{'--accent':color} as React.CSSProperties}>
 <div className="skillIntro"><small>0{n+1} / 06</small><h3>{name}</h3><p>{sub}</p></div>
 <div className="abilityGrid">{entries.map(([Icon,label,note])=><div className="ability" key={label}><Icon size={29} strokeWidth={1.65} aria-hidden="true"/><strong>{label}</strong><p>{note}</p></div>)}</div>
 </div>)}</div></section>
}
