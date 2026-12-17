/* Playorithm smoke test. Run with: node tests/smoke.js
   Loads the scripts listed in index.html (in order) inside a Node VM with a tiny fake DOM, then:
   1. checks every topic in the sheet data has a lesson entry,
   2. runs every lesson with its default input until it finishes,
   3. draws every frame through the real renderer and checks that tree/graph frames produce an <svg>
      and table frames produce a <table> (a silent fallback to plain boxes would fail here). */
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(f=>!/layout|app\.js/.test(f));
const els={};const el=id=>els[id]||(els[id]={innerHTML:'',textContent:'',checked:false,value:'',classList:{add(){},remove(){}},style:{}});
const ctx={console,document:{getElementById:el,body:{classList:{add(){},remove(){},contains(){return false}}},addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},window:{scrollTo(){}},matchMedia:()=>({addEventListener(){}}),setTimeout,clearTimeout};
vm.createContext(ctx);
vm.runInContext('const $=id=>document.getElementById(id)',ctx); // same helper that app.js defines
for(const f of scripts)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
ctx.__out={};
vm.runInContext(`(()=>{const out=__out;out.fail=[];out.total=0;out.animated=0;out.frames=0;
const fail=(...a)=>out.fail.push(a.join(' '));
out.intro=0;for(const n of [...new Set([...Object.keys(REF),...Object.keys(LESS)])]){const T=LESS[n];if(!T){fail('Missing lesson topic:',n);continue}
 (REF[n]?REF[n].rows:T.algos.map(a=>[a.name])).forEach((row,i)=>{if(REF[n])out.total++;else out.intro++;const A=T.algos[i];if(!A||!A.run)return;
  try{let arg,P;if(A.g){arg=cg(mkG(A));P={s:A.pd,t:Number(A.pd),p:A.pd}}else{arg=A.k==='n'?A.d.split(',').map(Number):A.k==='s'?[...A.d]:A.d.split(',').map(x=>x.trim()).filter(Boolean);P={t:Number(A.pd),p:A.pd};if(A.chk&&A.chk(arg,A.pd))throw new Error('default input fails its own check');if(A.re&&!arg.every(x=>new RegExp(A.re).test(x)))throw new Error('default input does not match its pattern')}
   LP.G=A.g?arg:null;LP.a=A.g?[]:arg;LP.disp=null;const g=A.run(arg,P);let c=0,r;
   while(!(r=g.next()).done){if(++c>5000)throw new Error('does not finish');const f=r.value;out.frames++;Ldraw(f);const h=document.getElementById('lc').innerHTML;
    if((f.G||LP.G)&&!h.includes('<svg'))throw new Error('graph or tree frame was not drawn as a graph');
    if(f.tb&&!h.includes('<table'))throw new Error('table frame was not drawn as a table');if(f.ch&&!h.includes('<svg'))throw new Error('chart frame was not drawn')}
   if(c<2)throw new Error('only '+c+' frame(s)');out.animated++}
  catch(e){fail(n+' / '+row[0]+': '+e.message)}})}
})()`,ctx);
vm.runInContext("if(!Home||Home.courses.length<5||Home.courses.filter(c=>c.ready).map(c=>c.id).join()!=='dsa,java'||Home.courses.some(c=>c.ready&&!c.hash))throw new Error('Home page course cards are wrong')",ctx);
vm.runInContext(`(()=>{const ids=new Set();if(JTOP.length!==142)throw new Error('Java outline should have 142 topics, has '+JTOP.length);JTOP.forEach(t=>{if(ids.has(t.id))throw new Error('Duplicate Java topic id '+t.id);ids.add(t.id)});
const need=['lv','min','def','what','why','apps','syn','use','smp','real','bad','tip','iq','qz','tr','key'];
for(const id in JC){if(!ids.has(id))throw new Error('Java content for unknown topic '+id);const C=JC[id];for(const k of need)if(!C[k]||(Array.isArray(C[k])&&!C[k].length))throw new Error('Java topic '+id+' is missing '+k);
 if(!C.syn.c||!C.smp.c||!C.smp.o)throw new Error('Java topic '+id+' needs syntax code and sample code with output');
 C.qz.forEach(q=>{if(!(q[2]>=0&&q[2]<q[1].length))throw new Error('Java topic '+id+' has a quiz answer out of range')});
 (C.rel||[]).forEach(r=>{if(!ids.has(r))throw new Error('Java topic '+id+' relates to unknown topic '+r)});
 if(C.demo!==undefined&&!LESS['Java Demos'].algos[C.demo])throw new Error('Java topic '+id+' uses a missing demo');
 if(!jhl(C.smp.c).includes('<span'))throw new Error('Highlighter produced nothing for '+id);
 const h=jhl('String s = "a<b"; // note');if(h.includes('<b'))throw new Error('Highlighter did not escape HTML')}
})()`,ctx);
const o=ctx.__out;
console.log(`Sheet lessons outside Sorting: ${o.total}, intro lessons: ${o.intro}, animated and passing (all): ${o.animated}, frames drawn: ${o.frames}`);
if(o.fail.length){console.log('\nFAILURES ('+o.fail.length+'):');o.fail.slice(0,15).forEach(f=>console.log(' - '+f));if(o.fail.length>15)console.log(' ...and '+(o.fail.length-15)+' more');process.exit(1)}
console.log('All good.');
