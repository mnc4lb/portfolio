const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1440,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error')e.push(m.text())});
await p.goto('http://localhost:8080/');await p.waitForTimeout(300);await p.screenshot({path:'h0.png'});await p.waitForTimeout(2300);await p.screenshot({path:'h1.png'});
await p.addStyleTag({content:'[data-k],[data-r]{opacity:1!important;transform:none!important}html{scroll-behavior:auto!important}'});
const H=await p.evaluate(()=>document.body.scrollHeight);
for(let i=1;i<9;i++){await p.evaluate(y=>scrollTo(0,y),i*700);await p.waitForTimeout(500);await p.screenshot({path:`h${i+1}.png`})}
const m=await b.newPage({viewport:{width:390,height:844}});await m.goto('http://localhost:8080/');await m.waitForTimeout(2600);await m.screenshot({path:'hm.png'});
console.log(H,e,await m.evaluate(()=>document.documentElement.scrollWidth>innerWidth));await b.close()})();
