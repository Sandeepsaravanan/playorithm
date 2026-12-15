/* Playorithm: App state, sidebar, navigation and start-up. Loaded last. */
let done=new Set();try{done=new Set(JSON.parse((localStorage.getItem('playorithm-done')||localStorage.getItem('dsa-done'))||'[]'))}catch(e){}
const save=()=>{try{localStorage.setItem('playorithm-done',JSON.stringify([...done]))}catch(e){}};
let page="Sorting",cur="bubble",base=[38,12,57,24,9,46,31,18,63,27],arr,dn,gen,running=false,timer,comps=0,writes=0,finished=false;
const $=id=>document.getElementById(id);
function nav(){const I=Object.keys(LESS).filter(k=>!INTRO[k]);$('nav').innerHTML='<a class="brand" href="./" aria-label="Playorithm home"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/logo-full-dark.png"><img src="assets/logo-full.png" alt="Playorithm" width="238" height="58"></picture></a><p>Watch algorithms run, step by step.</p><div class="sep">Start here</div>'+START.map(btn).join('')+'<div class="sep">Interactive lessons</div>'+btn("Sorting")+I.map(btn).join('');}
const btn=n=>`<button class="${n===page?'on':''}" onclick="go('${n}')">${NAMES[n]||n}<span class="ok">${done.has(n)?'✓':''}</span></button>`;
function go(n){stop();Lstop();page=n;try{localStorage.setItem('playorithm-last',n)}catch(e){}if(n!==LP.topic){LP.topic=n;LI=0;LP.in=null}nav();Layout.sync(n);show(n);window.scrollTo(0,0)}
function planPage(n){const t=REF[n],e=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
$('main').innerHTML=`<h1>${e(n)}</h1><p class="lead">${t.rows.length} algorithms from your “${e(t.sheet)}” sheet. Animated lessons for this topic arrive in a later phase.</p><div class="refs">${t.rows.map(r=>`<div class="card"><h3>${e(r[0])}</h3><dl>${t.cols.slice(1).map((c,i)=>r[i+1]?`<dt>${e(c)}</dt><dd>${e(r[i+1])}</dd>`:'').join('')}</dl></div>`).join('')}</div><button class="done" onclick="mark('${n}')">${done.has(n)?'Completed. Click to undo':'Mark as complete'}</button>`}
function mark(n='Sorting'){done.has(n)?done.delete(n):done.add(n);save();nav();show(n)}

// New visitors start at "Start Here". Returning visitors continue where they stopped.
go((()=>{try{const l=localStorage.getItem('playorithm-last');return l&&(INTRO[l]||l==='Sorting'||LESS[l])?l:'Start Here'}catch(e){return'Start Here'}})());
