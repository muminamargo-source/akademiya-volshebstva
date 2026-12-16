global.window=global;global.document={getElementById:()=>null,querySelector:()=>null};
require('../story.js');
for(const f of ['expression','resource-path-policy','story-loader'])require('../engine/'+f+'.js');
const sc=Object.fromEntries(STORY.scenes.map(s=>[s.id,s.actions])),ev=VNExpression.evaluate;
let seed=214, v,route,vis=new Set(),ends={},extra=0,rt={},routes={};
let actor,locationId;
const sprites=new Set(['eva','mama','orion','lira','morok','avrora','alarih','lumen','voron','lili','selena','bor','agata','pero']);
function run(actions){
 for(let a of actions){
 let g;
 switch(a.type){
 case 'char':actor=a.charId;break;
 case 'bg':locationId=a.bgId;break;
 case 'say':
   if(sprites.has(a.charVar) && actor!==a.charVar && !(a.charVar==='lumen' && locationId==='bg51_lyumen_s_konvertom'))
     throw Error([locationId,actor,a.charVar,a.text].join(' / '));
   break;
 case 'set':let [k,f]=a.expression.split(' = ');v[k]=ev(f,v);break;
 case 'if_expr':if(ev(a.condition,v))return a.target;break;
 case 'goto':return a.target;
 case 'if_block':g=run(a.branches.find(b=>ev(b.condition,v))?.actions||a.elseActions||[]);if(g)return g;break;
 case 'choice':let i=Math.floor((seed=seed*16807%2147483647)/2147483647*a.choices.length);route.push(i+1);if(a.title?.includes("обещание"))extra++;return run(a.choices[i].actions);
 }
 }
}
for(let t=0;t<12000;t++){
 v={...STORY.vars};route=[];let k='intro',n=0;
 while(k!='the_end'&&n++<350){
 actor=null;vis.add(k);if(/^k\d$/.test(k)){ends[k]=(ends[k]||0)+1;routes[k]??=route.join(' ')}
 let next=run(sc[k]);if(v.zn<0||v.zn>100||v.dr<0||v.dr>100||v.keys<0||v.keys>5)throw Error(k);if(['m05','m13','m16','m24'].includes(next))rt[k+'->'+next]=1;k=next;
 }
 if(n>=350)throw Error('loop '+k)
}
const assert = require('node:assert/strict');
assert.equal(PARSE_ERRORS.length,0);
assert.equal(Object.keys(ends).length,6);
assert.ok(extra>0);
for(const edge of ['m07_return->m05','m15_b->m13','m17_a->m16','m25_wrong->m24']) assert.ok(rt[edge],edge);
const visitedBySimulation = vis.size;
v = { ...STORY.vars, dr: 25, x_key: 0 };
assert.equal(run(sc.m24_b),'m24_b_no');
assert.equal(run(sc.m24_b_no),'m25');
assert.equal(v.with_friends,0);
vis.add('m24_b_no');
v.dr=35;v.x_key=1;assert.equal(run(sc.m24_b),'m24_b_yes');
console.log('Visited in simulation',visitedBySimulation);
assert.deepEqual(Object.keys(sc).filter(k=>!vis.has(k)),['the_end']);
console.log(ends,extra,routes);
