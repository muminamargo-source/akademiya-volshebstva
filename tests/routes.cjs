global.window=global;global.document={getElementById:()=>null,querySelector:()=>null};
require('../story.js');
for(const f of ['expression','resource-path-policy','story-loader'])require('../engine/'+f+'.js');
const sc=Object.fromEntries(STORY.scenes.map(s=>[s.id,s.actions])),ev=VNExpression.evaluate;
let seed=214, v,route,vis=new Set(),ends={},extra=0,rt={},routes={};
function run(actions){
 for(let a of actions){
 let g;
 switch(a.type){
 case 'set':let [k,f]=a.expression.split(' = ');v[k]=ev(f,v);break;
 case 'if_expr':if(ev(a.condition,v))return a.target;break;
 case 'goto':return a.target;
 case 'if_block':g=run(a.branches.find(b=>ev(b.condition,v))?.actions||a.elseActions||[]);if(g)return g;break;
 case 'choice':let i=Math.floor((seed=seed*16807%2147483647)/2147483647*a.choices.length);route.push(i+1);if(a.title?.includes("обещание"))extra++;return run(a.choices[i].actions);
 }
 }
}
for(let t=0;t<3000;t++){
 v={...STORY.vars};route=[];let k='intro',n=0;
 while(k!='the_end'&&n++<350){
 vis.add(k);if(/^k\d$/.test(k)){ends[k]=(ends[k]||0)+1;routes[k]??=route.join(' ')}
 let next=run(sc[k]);if(['m05','m13','m16','m24'].includes(next))rt[k+'->'+next]=1;k=next;
 }
 if(n>=350)throw Error('loop '+k)
}
const assert = require('node:assert/strict');
assert.equal(PARSE_ERRORS.length,0);
assert.equal(Object.keys(ends).length,6);
assert.ok(extra>0);
for(const edge of ['m07_return->m05','m15_b->m13','m17_a->m16','m25_wrong->m24']) assert.ok(rt[edge],edge);
assert.deepEqual(Object.keys(sc).filter(k=>!vis.has(k)),['the_end']);
console.log(ends,extra,routes);
