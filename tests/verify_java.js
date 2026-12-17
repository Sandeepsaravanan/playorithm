/* Compiles and runs every Java sample in the course (and every complete practice solution) and compares the real output with the output shown on the page.
   Needs a JDK (javac and java on the PATH). Run with: node tests/verify_java.js */
const fs=require('fs'),vm=require('vm'),path=require('path'),os=require('os'),cp=require('child_process');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(f=>!/layout|app\.js|home\.js/.test(f));
const el=()=>({innerHTML:'',textContent:'',checked:false,value:'',classList:{add(){},remove(){}},style:{}});
const ctx={console,document:{getElementById:el,body:{classList:{add(){},remove(){},contains(){return false}}},addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},window:{scrollTo(){}},matchMedia:()=>({addEventListener(){}}),setTimeout,clearTimeout};
vm.createContext(ctx);vm.runInContext('const $=id=>document.getElementById(id)',ctx);
for(const f of scripts)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const JC=vm.runInContext('JC',ctx);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'jv-'));let ok=0,bad=0,skipped=0;
function run(label,code,expected){
  const m=code.match(/public\s+class\s+(\w+)/)||code.match(/class\s+(\w+)[^{]*\{[^]*?static\s+void\s+main/);
  if(!m||!/static\s+void\s+main/.test(code)){skipped++;return}
  const dir=fs.mkdtempSync(path.join(tmp,'t-'));fs.writeFileSync(path.join(dir,m[1]+'.java'),code);
  const c=cp.spawnSync('javac',['-d',dir,path.join(dir,m[1]+'.java')],{encoding:'utf8'});
  if(c.status!==0){bad++;console.log('COMPILE ERROR',label,'\n'+c.stderr.split('\n').slice(0,6).join('\n'));return}
  const r=cp.spawnSync('java',['-cp',dir,m[1]],{encoding:'utf8',timeout:20000});
  const got=(r.stdout||'').replace(/\r/g,'').trim(),want=expected.replace(/\r/g,'').trim();
  if(got===want)ok++;else{bad++;console.log('OUTPUT DIFFERS',label,'\n  page says:',JSON.stringify(want),'\n  java gave:',JSON.stringify(got))}}
for(const id of Object.keys(JC)){const C=JC[id];
  if(!C.smp.skip)run(id+' sample',C.smp.c,C.smp.o);else skipped++;
  if(C.tr&&C.tr.o&&C.tr.a)run(id+' practice',C.tr.a,C.tr.o)}
console.log(`Java samples checked: ${ok} passed, ${bad} failed, ${skipped} skipped (not runnable on their own).`);
process.exit(bad?1:0);
