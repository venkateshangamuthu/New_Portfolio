const fs=require('fs')
const assets=Array.from({length:14},(_,i)=>fs.existsSync('certs/'+i+'.jpg')?{jpg:'./certs/'+i+'.jpg',pdf:'./certs/'+i+'.pdf'}:null)
fs.writeFileSync('assets.json',JSON.stringify(assets))
const js=require('esbuild').buildSync({entryPoints:['main.tsx'],bundle:true,minify:true,write:false,define:{'process.env.NODE_ENV':'"production"'},target:'es2020',legalComments:'inline'}).outputFiles[0].text
const html=fs.readFileSync('index.html','utf8').replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+fs.readFileSync('style.css','utf8')+'</style>').replace(/<script .*?<\/script>/,()=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>')
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',html.replaceAll('./pair.jpg',()=> 'data:image/jpeg;base64,'+fs.readFileSync('pair.jpg').toString('base64')).replaceAll('./posters.jpg',()=> 'data:image/jpeg;base64,'+fs.readFileSync('posters.jpg').toString('base64')).replace(/\.\/certs\/\d+\.(jpg|pdf)/g,(path,ext)=>'data:'+(ext==='jpg'?'image/jpeg':'application/pdf')+';base64,'+fs.readFileSync(path).toString('base64')).replaceAll('./portrait.png',()=> 'data:image/png;base64,'+fs.readFileSync('portrait.png').toString('base64')).replaceAll('./Venkatesh.pdf',()=> 'data:application/pdf;base64,'+fs.readFileSync('Venkatesh.pdf').toString('base64')))
