const {createCanvas}=require('@napi-rs/canvas'),vm=require('vm'),fs=require('fs'),assert=require('assert'),path=require('path');
const root=path.join(__dirname,'..'),nodes={miniMapCanvas:createCanvas(100,100),worldMapCanvas:createCanvas(720,720),discoveryCount:{},discoveryJournal:{dataset:{}},discoveryNotice:{hidden:true},discoveryTitle:{},discoveryStory:{},regionNotice:{hidden:true},bagPanel:{hidden:true},lootPanel:{hidden:true}};
const cx=vm.createContext({console,Map,Set,Math,Number,assert,$:id=>nodes[id],document:{getElementById:id=>nodes[id],createElement:()=>createCanvas(1,1)}});let src=fs.readFileSync(path.join(root,'game.js'),'utf8');vm.runInContext(src.slice(0,src.indexOf('let engine;')),cx);vm.runInContext(fs.readFileSync(path.join(root,'living-world.js'),'utf8'),cx);cx.nodes=nodes;cx.base=createCanvas(720,720);
console.log(vm.runInContext(`
const l=makeValleyLayout(),sites=ValleyLife.discoveries(l),s={valleyLayout:l,lifeSites:sites,lifeSeen:new Set,player:{x:1800,y:1800},worldMapOpen:true,worldMapBase:base,roundStartAt:0,rivalNavObjects:[]};
assert.equal(sites.length,10);
drawWorldMap(s,1,true);assert.equal(nodes.discoveryCount.textContent,'0 / 10 DISCOVERED');
for(const site of sites){const x=Math.round(site.x*.2),y=Math.round(site.y*.2);assert(nodes.worldMapCanvas.getContext('2d').getImageData(x,y,1,1).data[3]>0,'missing map pin '+site.id);}
s.worldMapOpen=false;s.player={...sites[0].anchor};updateDiscoveryNotice(s,500);assert(s.lifeSeen.has(sites[0].id));assert.equal(nodes.discoveryNotice.hidden,false);assert.equal(nodes.discoveryTitle.textContent,sites[0].title);
s.worldMapOpen=true;drawWorldMap(s,800,true);assert.equal(nodes.discoveryCount.textContent,'1 / 10 DISCOVERED');assert(nodes.discoveryJournal.textContent.includes(sites[0].title));
'PASS 10 visible mystery pins, actual discovery notification, count and journal update';`,cx));
if(process.env.VALLEY_PREVIEW)fs.writeFileSync(process.env.VALLEY_PREVIEW,nodes.worldMapCanvas.toBuffer('image/png'));
