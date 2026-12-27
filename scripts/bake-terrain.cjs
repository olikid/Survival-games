const fs=require('fs'),vm=require('vm'),{createCanvas,loadImage}=require('@napi-rs/canvas');
process.chdir(require('path').join(__dirname,'..'));
const context=vm.createContext({console,Math,document:{createElement:()=>createCanvas(1,1)}});
vm.runInContext(fs.readFileSync('game.js','utf8').split('let engine;')[0]+'\nthis.layout=makeValleyLayout();',context);
let code=fs.readFileSync('world-art.js','utf8').replace('return {create,ground,frames,','return {create,ground,gradeLegacyGrass,gradeHeritageStone,seatTerrainCutout,bridgePlate,frames,');vm.runInContext(code+'\nthis.art=ValleyArt;',context);
(async()=>{const {art,layout}=context;const im=key=>loadImage(key+'.webp');const [atlas,terrain,biomes,cliff,village,bridgeRaw,monumentRaw,mosswatchFloor,groveHillRaw,groveSpringRaw,groveProps,cinderMaterials,cinderRidge,cinderNature,cinderBuildings]=await Promise.all(['valley-atlas','valley-terrain','valley-biomes','valley-cliff','valley-village-ground','valley-grand-bridge','valley-monument','valley-mosswatch-floor','valley-whisperwood-hill','valley-whisperwood-spring','valley-whisperwood-props','valley-cinderfall-ground','valley-cinderfall-ridge','valley-cinderfall-nature','valley-cinderfall-buildings'].map(im));
const lily={};for(const k of ['houses','props','nature','shore','waterfall','ground','expansion','ridge']){const raw=await im('valley-lilyglass-'+k);lily[k]=k==='ground'||k==='ridge'?art.gradeLegacyGrass(raw,.65):raw;}
const cinder={materials:cinderMaterials,ridge:art.seatTerrainCutout(cinderRidge),nature:cinderNature,buildings:cinderBuildings};
const villageGround=art.gradeLegacyGrass(village),bridge=art.gradeHeritageStone(bridgeRaw),monument=art.gradeHeritageStone(monumentRaw),groveHill=art.gradeLegacyGrass(groveHillRaw,.85),groveSpring=art.gradeLegacyGrass(art.seatTerrainCutout(groveSpringRaw),.7),projected=art.bridgePlate(bridge,terrain);
fs.writeFileSync('valley-bridge-projected.webp',projected.toBuffer('image/webp',95));
for(const y of [0,1800])for(const x of (process.argv.includes('--east')?[1800]:[0,1800])){
 const c=await art.ground(terrain,layout,{x,y,w:1800,h:1800},biomes,cliff,villageGround,bridge,monument,projected,mosswatchFloor,groveHill,groveSpring,cinder,lily,groveProps,async n=>console.log(x,y,n),atlas);
 const name='valley-ground-'+x+'-'+y;fs.writeFileSync(name+'.webp',c.toBuffer('image/webp',90));console.log(name,fs.statSync(name+'.webp').size);c.width=c.height=1;
}
})().catch(e=>{console.error(e);process.exit(1)});
