const {chromium}=require('playwright-core'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const dir=path.resolve(process.argv[2]);
 const ctx=await chromium.launchPersistentContext('',{executablePath:process.env.TEST_BROWSER,channel:'chromium',headless:true,args:['--disable-extensions-except='+dir,'--load-extension='+dir,'--disable-background-networking']});
 try{
 const popup=await ctx.newPage();popup.setDefaultTimeout(5000);
 await popup.goto('chrome://extensions/');const id=await popup.locator('extensions-item').first().getAttribute('id');
 const url='chrome-extension://'+id+'/';
 await popup.goto(url+require(path.join(dir,'manifest.json')).action.default_popup);
 const p=await ctx.newPage();p.setDefaultTimeout(4500);
 await p.route('http://localhost:4567/',r=>r.fulfill({contentType:'text/html',body:'<input id="a"><textarea id="t"></textarea><div id="ed" contenteditable="true"></div><input type=password id="pass">'}));
 await p.goto('http://localhost:4567/');
 await p.waitForTimeout(400);
const host='#chameleon-dom-shadow-host';
await p.waitForSelector(host);
const frame=()=>p.locator(host+' canvas').evaluate(c=>c.toDataURL());
const a=await frame();await p.waitForTimeout(300);assert.notEqual(a,await frame());
await p.emulateMedia({reducedMotion:'reduce'});await p.waitForSelector(host,{state:'hidden'});
const stop=await frame();await p.mouse.move(80,100);await p.waitForTimeout(350);assert.equal(stop,await frame());
await p.emulateMedia({reducedMotion:'no-preference'});await p.waitForSelector(host);
await popup.locator('#toggle-enabled').evaluate(t=>t.click());await p.waitForSelector(host,{state:'hidden'});
await p.reload();await p.waitForTimeout(450);assert.equal(await p.locator(host).count(),0);
await popup.locator('#toggle-enabled').evaluate(t=>t.click());await p.waitForSelector(host);
console.log('Animation changes, reduced motion stays still, enable/disable, reload passed');
 }finally{await ctx.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
