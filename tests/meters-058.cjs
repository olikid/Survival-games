const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),{createCanvas}=require('@napi-rs/canvas');
const css=fs.readFileSync('style.css','utf8'),html=fs.readFileSync('index.html','utf8'),src=fs.readFileSync('game.js','utf8');
assert(css.includes('height:15px;min-width:0;border:1px'));
assert(css.includes('grid-template-columns:repeat(2,minmax(0,1fr))'));
assert(html.includes('role="progressbar" aria-label="Health"'));
assert(html.includes('role="progressbar" aria-label="Stamina"'));
const g=createCanvas(1,1).getContext('2d');
for(const [w,h] of [[320,640],[350,680],[390,844],[844,390],[640,360],[1440,900]]){
 const slot=w>h&&w>=560?48:Math.min(54,Math.max(43,.13*w)),bar=slot*4+22,meter=(bar-4)/2,available=meter-2-8-3;
 g.font='700 9px sans-serif';const label=Math.max(...['STAMINA','REST 5s','HP'].map(s=>g.measureText(s).width+s.length*.28));
 g.font='700 '+(w<=350?'9':'10')+'px sans-serif';const value=g.measureText('100/100').width;
 assert(label+value<=available+1,JSON.stringify({w,h,meter,available,label,value}));
}
const ctx=vm.createContext({console,Math,Map,Number,assert});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const rects=[],graphics={clear(){},fillStyle(){},lineStyle(){},strokeRoundedRect(){},fillRoundedRect(...v){rects.push(v)},fillRect(...v){rects.push(v)}};
survivalMethods.drawPlayerMeters.call({playerMeters:graphics,player:{x:120,y:150},survival:{health:50,stamina:25},playerDead:false,valleyLayout:null});
assert.equal(rects[0][2],40);assert.equal(rects[0][3],10);assert.equal(rects[2][2],18);assert.equal(rects[4][2],9);
'PASS compact meter widths, text measurements at 6 screen sizes, actor bars retain exact fill fractions'
`,ctx));
