/* Playorithm: shared helpers for drawing trees, heaps and extra graphs. Loaded before the topic files that use them. */
const walk=(n,f)=>{if(n){walk(n.l,f);f(n);walk(n.r,f)}};
const bin=(x,w)=>x.toString(2).padStart(w||0,'0');
function scaleTree(nodes,cnt,md){const sx=Math.min(56,500/Math.max(cnt-1,1)),sy=Math.min(70,230/Math.max(md,1)),ox=(560-(cnt-1)*sx)/2;for(const id in nodes){const[x,d]=nodes[id];nodes[id]=[ox+x*sx,38+d*sy]}}
/* binary tree (nodes have id, l, r): x follows in-order position */
function TGb(root,lab){const nodes={},edges=[],L={};let cnt=0,md=0;(function w(n,d){if(!n)return;md=Math.max(md,d);w(n.l,d+1);nodes[n.id]=[cnt++,d];L[n.id]=lab(n);if(n.l)edges.push([n.id,n.l.id]);if(n.r)edges.push([n.id,n.r.id]);w(n.r,d+1)})(root,0);scaleTree(nodes,cnt,md);return{dir:0,w:0,nodes,edges,lab:L,k:(u,v)=>u+'>'+v}}
/* general tree (kids(n) returns children): parent sits above its children */
function TGg(root,kids,lab){const nodes={},edges=[],L={};let cnt=0,md=0;(function w(n,d){md=Math.max(md,d);const xs=kids(n).map(c=>{w(c,d+1);edges.push([n.id,c.id]);return nodes[c.id][0]});nodes[n.id]=[xs.length?(xs[0]+xs[xs.length-1])/2:cnt++,d];L[n.id]=lab(n)})(root,0);scaleTree(nodes,cnt,md);return{dir:0,w:0,nodes,edges,lab:L,k:(u,v)=>u+'>'+v}}
/* heap stored in an array, drawn as a complete binary tree */
function HG(a){const nodes={},edges=[],lab={};a.forEach((v,i)=>{const l=Math.floor(Math.log2(i+1)),idx=i+1-(1<<l),cnt=1<<l;nodes['h'+i]=[Math.round((idx+.5)/cnt*540+10),34+l*66];lab['h'+i]=v;if(i)edges.push(['h'+((i-1)>>1),'h'+i])});return{dir:0,w:0,nodes,edges,lab,k:(u,v)=>u+'>'+v}}
const HF=(a,n,m,lb)=>({G:HG(a),n:n||{},lb:lb||{},i:'Array: ['+a.join(', ')+']',m});
/* extra graphs used by backtracking, divide and conquer and misc lessons */
(function(){const ring=(n,cx,cy,rx,ry,a0)=>{const o={};for(let i=0;i<n;i++){const t=(a0||-Math.PI/2)+i/n*2*Math.PI;o[String.fromCharCode(65+i)]=[Math.round(cx+rx*Math.cos(t)),Math.round(cy+ry*Math.sin(t))]}return o};
GR.H={dir:0,w:0,nodes:ring(6,280,150,200,105),edges:[["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["A","F"],["B","E"],["A","C"]]};
const rg=ring(5,400,150,85,95,Math.PI);
GR.L={dir:1,w:0,nodes:{A:[40,150],B:[115,150],C:[190,150],D:rg.A,E:rg.B,F:rg.C,G:rg.D,H:rg.E},edges:[["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","H"],["H","D"]]};
GR.P={dir:0,w:0,nodes:{A:[50,230],B:[110,70],C:[170,190],D:[215,100],E:[270,250],F:[320,120],G:[335,175],H:[430,60],I:[490,210]},edges:[]};
})();
