const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await b.newPage({viewport:{width:844,height:390}});const errs=[];pg.on('pageerror',e=>errs.push('PAGEERR '+e.message+'\n'+(e.stack||'').split('\n').slice(0,4).join('\n')));
await pg.addInitScript(()=>{window.__TEST=1});await pg.goto('file://'+require('path').resolve(__dirname,'..','index.html')+'');await pg.waitForTimeout(1500);
const run=async(n,fn)=>pg.evaluate(([n,fn])=>{const f=fn?new Function('G','i',fn):null;const t=performance.now();for(let i=0;i<n;i++){if(f)f(G,i);G.update(1/30)}G.draw();return (performance.now()-t)/n},[n,fn||'']);
await pg.evaluate(()=>{G.start('new');G.P.melee.push('spear','sword','whip');G.P.ranged.push('bow','net','disc');G.P.hasCloak=true;G.P.net=4});await run(10);
const out=[];
for(const k of ['giap','sa','bang','ho','hai','duchau','kengia','phucvuong','suonghau','cangvuong']){
 if(!(await pg.evaluate(k=>!!G.ents().find(e=>e.k===k&&!e.dead),k))){out.push(k+':gone');continue}
 await pg.evaluate(k=>{const e=G.ents().find(e=>e.k===k);G.P.x=e.x-11;G.P.z=e.z+2;G.S().tod=Math.random();G.W.type=Math.random()<.5?'storm':'clear';G.setCam(-1.57,.3)},k);
 const ms=await run(420,"if(i%7==0)G.act.A();if(i%40==5){G.act.F();G.act.FU()}if(i%45==9)G.act.D();if(i%60==3)G.act.T();if(i%90==0)G.act.S1();if(i%130==0)G.act.S2();if(i%150==0)G.act.V();if(i%170==0)G.act.C();G.P.hp=G.P.mhp;G.P.en=100;");
 out.push(k+':'+ms.toFixed(2)+'ms');await pg.evaluate(k=>{const e=G.ents().find(e=>e.k===k&&!e.dead);if(e)G.hurt(e,99999,'pierce',G.P.x,G.P.z,{pl:1})},k);await run(240)}
console.log(out.join(' '));
// roam with full spawns at night in each biome, death + respawn
for(const [x,z] of [[90,90],[-230,-20],[0,-230],[172,90]]){await pg.evaluate(([x,z])=>{G.P.x=x;G.P.z=z;G.S().tod=.95;G.S().corp=true},[x,z]);await run(700,"if(i%11==0)G.act.A();if(i==300)G.P.hp=1;")}
await pg.evaluate(()=>{G.P.x=0;G.P.z=8});await run(5);await pg.evaluate(()=>G.act.I());
console.log(await pg.evaluate(()=>JSON.stringify([G.S().trophies.length,Object.keys(G.S().minis).length,G.S().deaths,G.ents().length,document.getElementById('ovMenu').style.display])));
console.log('ERRS',errs.length,errs.slice(0,5).join('\n'));await b.close()})();
