const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const engine = fs.readFileSync(path.join(__dirname, '../engine/engine.js'), 'utf8');
const camera = engine.slice(engine.indexOf('var dialogCamera ='), engine.indexOf('function applyBackgroundScrollPosition()'));
let frame, reduced = false;
const image = {};
const scroll = {enabled:true, available:true, position:.5, owner:'background', target:image, container:{clientWidth:400}, maxOffset:600};
const ctx = {backgroundScroll:scroll,elBg:image,state:{currentBgId:'bg91_cellar'},bg360Runtime:{active:false},
 performance:{now:()=>0},requestAnimationFrame:cb=>{frame=cb;return 1},cancelAnimationFrame:()=>{frame=null},
 window:{matchMedia:()=>({matches:reduced})},applyBackgroundScrollPosition:()=>{}};
vm.runInNewContext(camera,ctx);
function say(id) {frame=null;ctx.panToSpeaker(id)}
say('eva');frame(170);assert.ok(scroll.position<.5 && scroll.position>.43);frame(340);
const left=scroll.position;
say('eva');assert.equal(frame,null);
say('morok');frame(340);assert.ok(scroll.position>.5);
say('eva');frame(340);assert.equal(scroll.position,left);
say('morok');ctx.stopDialogPan();assert.equal(frame,null);
ctx.state.currentBgId='bg52_pismo_akademii';say('eva');assert.equal(frame,null);
ctx.state.currentBgId='bg92_winter_hall';reduced=true;say('voron');frame(0);assert.ok(scroll.position>.5);
scroll.dragging=true;say('eva');assert.equal(frame,null);
scroll.dragging=false;scroll.focusX=.25;say('eva');assert.equal(frame,null);
console.log('Camera checks passed');
scroll.focusX=null; reduced=false;
let calls=0;
ctx.panToSpeaker('eva',()=>calls++);
frame(160);assert.equal(calls,0);
frame(340);assert.equal(calls,1);
ctx.panToSpeaker('morok',()=>calls++);
ctx.stopDialogPan(true);assert.equal(calls,2);
ctx.panToSpeaker('eva',()=>calls++);
ctx.resetDialogPan();assert.equal(calls,2);
