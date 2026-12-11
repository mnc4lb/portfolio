const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const pg of process.argv.slice(2)){const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('http://localhost:8080/'+pg,{waitUntil:'networkidle'});await p.addStyleTag({content:'[data-r],[data-o]{opacity:1!important;transform:none!important;clip-path:none!important}html{scroll-behavior:auto!important}'});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)});
const H=await p.evaluate(()=>document.body.scrollHeight);const n=Math.min(8,Math.ceil(H/900));
for(let i=0;i<n;i++){await p.evaluate(y=>scrollTo(0,y),i*900);await p.waitForTimeout(250);await p.screenshot({path:`s-${pg}-${i}.png`})}
await p.close();console.log(pg,n)}await b.close()})();
