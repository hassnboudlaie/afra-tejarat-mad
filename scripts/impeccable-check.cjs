"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");const AxeBuilder=require("@axe-core/playwright").default;
const root=path.resolve(__dirname,".."),out=path.join(root,"qa-artifacts");fs.mkdirSync(out,{recursive:true});
const repo=path.basename(root),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const cssFile=repo==="afra-tejarat-mad"?"assets/site.css":"impeccable.css";
const css=fs.readFileSync(path.join(root,cssFile),"utf8");
assert.ok(css.includes("Impeccable")&&css.includes("focus-visible"),"Missing accessibility layer");
assert.ok(html.includes('lang="fa"')&&html.includes('dir="rtl"'),"RTL lost");
if(repo==="naavsanat-culture-app"){
 assert.ok(html.includes("impeccable.css?v=20261114"));
 assert.ok(fs.existsSync(path.join(root,"next/assets/fonts/fonts.css")));
}else if(repo==="afra-tejarat-mad"){
 assert.ok(fs.statSync(path.join(root,"assets/fonts/Vazirmatn.ttf")).size>100000);
 assert.ok(fs.statSync(path.join(root,"assets/fonts/Vazirmatn.woff2")).size>100000);
 assert.ok(html.includes("Vazirmatn.woff2"));
 assert.ok(html.includes('href="./products/"'));
}else{
 assert.ok(html.includes("impeccable.css?v=20261114"));
 assert.ok(!html.includes("fonts.googleapis.com"));
 assert.ok(fs.statSync(path.join(root,"assets/fonts/Vazirmatn.woff2")).size>100000);
 assert.ok(fs.existsSync(path.join(root,"assets/fonts/OFL-Vazirmatn.txt")));
}
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".woff2":"font/woff2",".ttf":"font/ttf",".png":"image/png",".svg":"image/svg+xml",".webp":"image/webp"};
const server=http.createServer((req,res)=>{
 try{
  let name=decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname);if(name.endsWith("/"))name+="index.html";
  const file=path.resolve(root,"."+name);if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return}
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);res.end("Not found");return}
   res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream","Cache-Control":"no-store"});res.end(data)});
 }catch(e){res.writeHead(500);res.end(String(e))}
});
async function main(){
 await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
 try{
  const browser=await chromium.launch({headless:true,args:["--enable-unsafe-swiftshader"]});
  try{
   for(const width of [320,390,768,1366]){
    const context=await browser.newContext({viewport:{width,height:width<=390?844:width===768?1024:900},isMobile:width<=390,hasTouch:width<=390});
    try{
     const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
     const response=await page.goto("http://127.0.0.1:"+server.address().port+"/",{waitUntil:"domcontentloaded",timeout:35000});
     assert.equal(response.status(),200);
     const metrics=await page.evaluate(async()=>{await document.fonts.load('400 18px "Vazirmatn"');return {font:getComputedStyle(document.body).fontFamily,loaded:document.fonts.check('400 18px "Vazirmatn"'),overflow:document.documentElement.scrollWidth-innerWidth}});
     assert.ok(metrics.loaded,"Vazirmatn failed "+width);assert.match(metrics.font,/Vazirmatn/);
     if(repo==="afra-tejarat-mad"){
      await page.locator('.spin-studio.loaded img').waitFor({state:'visible',timeout:20000});
      await page.waitForFunction(()=>document.querySelector('.spin-window img')?.naturalWidth>=780);
      await page.locator('.spin-ruler input').evaluate(el=>{el.value='18';el.dispatchEvent(new Event('input',{bubbles:true}))});
      await page.locator('.spin-ruler input').press('ArrowRight');
      for(let j=0;j<3;j++)await page.locator('.spin-ruler input').press('ArrowRight');
      await page.waitForFunction(()=>document.querySelector('.spin-window img')?.src.includes('High_14?')&&document.querySelector('.spin-window img')?.naturalWidth>850);
      await page.locator('.spin-ruler input').blur();
      if(width===390){
       const cards=page.locator('#home-categories');await cards.scrollIntoViewIfNeeded();await cards.screenshot({path:path.join(out,repo+'-categories.png')});
       await page.locator('.spin-window').scrollIntoViewIfNeeded();
       const box=await page.locator('.spin-window').boundingBox();
       const x=box.x+box.width*.3,y=box.y+box.height*.52;
       await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+box.width*.22,y,{steps:10});await page.mouse.up();
       await page.waitForFunction(()=>!document.querySelector('.spin-window img').src.includes('High_14?'));
       await page.locator('.spin-ruler input').evaluate(el=>{el.value='22';el.dispatchEvent(new Event('input',{bubbles:true}))});
       await page.waitForFunction(()=>document.querySelector('.spin-window img').src.includes('High_14?'));
       console.log('PASS drag rotation, category layout');
      }
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
     }
     await page.screenshot({path:path.join(out,repo+"-"+width+".png"),fullPage:false});
     const axe=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
     const high=axe.violations.filter(x=>["serious","critical"].includes(x.impact));
     if(high.length)console.error("AXE_FINDINGS",JSON.stringify(high.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.slice(0,5).map(n=>n.target)}))));
     assert.equal(high.length,0,"Serious/critical WCAG accessibility defects");
     console.log("PASS",repo,width,"local font; overflow="+metrics.overflow,"axe serious/critical="+high.length,"runtime warnings="+errors.length);
     if(metrics.overflow>20)throw Error("Severe horizontal overflow "+metrics.overflow+"px at "+width+"px");
     if(repo==="afra-tejarat-mad"&&width<=768){
      const cards=await page.locator(".af-bod-catalog .af-bod-sector").evaluateAll(items=>items.map(card=>{
       const media=card.firstElementChild.getBoundingClientRect(),copy=card.querySelector(".af-sector-copy"),title=copy.querySelector("h3").getBoundingClientRect();
       return {ratio:title.width/card.clientWidth,stacked:title.top>=media.bottom-.5};
      }));
      assert.equal(cards.length,4,"Missing Afra sourcing categories");
      assert.equal(await page.locator('.af-bod-catalog a[href$="categories/mahle/"]').count(),1,"Missing MAHLE category");
      assert.equal(await page.locator('.af-bod-catalog a[href$="categories/rail/"]').count(),0,"Rail belongs in the catalogue only");
      assert.equal(await page.locator('.af-lookup-brands a[href$="categories/mahle/"]').count(),1,"Missing MAHLE brand");
      for(const card of cards){assert.ok(card.stacked&&card.ratio>=.77,"Afra sourcing titles must sit beneath the image at a readable width");}
     }
     if(repo==="afra-tejarat-mad"&&width===390){
      for(const lang of ["","en/"]){
       await page.goto("http://127.0.0.1:"+server.address().port+"/"+lang,{waitUntil:"domcontentloaded"});
       await page.waitForFunction(()=>document.body.dataset.ready==="true");
       const toggle=page.locator(".menu-toggle");
       await toggle.press("Enter");
       assert.equal(await toggle.getAttribute("aria-expanded"),"true");
       assert.equal(await page.locator("#main-nav a").first().evaluate(el=>el===document.activeElement),true,"Keyboard activation should focus the first navigation link");
       await page.keyboard.press("Tab");
       assert.equal(await page.locator("#main-nav a").nth(1).evaluate(el=>el===document.activeElement),true,"Tab should proceed to the next navigation link");
       await page.keyboard.press("Escape");
       assert.equal(await toggle.getAttribute("aria-expanded"),"false");
       assert.equal(await toggle.evaluate(el=>el===document.activeElement),true,"Escape should return focus to the toggle");
      }
      console.log("PASS FA/EN mobile menu keyboard navigation");
     }
     if(repo==="afra-tejarat-mad"&&width===390){
      const start="http://127.0.0.1:"+server.address().port+"/";
      for(const lang of ["","en/","ar/","tr/","zh/"]){
       await page.goto(start+lang,{waitUntil:"domcontentloaded"});
       const bar=page.locator('.afra-dock'),items=bar.locator('a');
       await bar.waitFor({state:"visible"});
       assert.deepEqual(await items.evaluateAll(links=>links.map(a=>a.dataset.dest)),['home','products','markets','news','contact']);
       assert.ok(await items.evaluateAll(links=>links.every(a=>a.clientWidth>=44&&a.clientHeight>=44&&a.scrollWidth<=a.clientWidth+1)));
       assert.equal(await page.locator('a[href*="request-quote/"]').count(),0);
       if(['ar/','tr/','zh/'].includes(lang)){
        await items.nth(1).click();
        await page.waitForSelector('.afra-dock a[data-dest=products][aria-current]');
       }
       assert.equal(await page.locator('input[type="search"],[role="search"],a[href*="categories/rail/"],img[src*="/rail."]').count(),0);
       await page.locator('.spin-window').scrollIntoViewIfNeeded();
       await page.locator('.spin-studio.loaded').waitFor({timeout:18000});
       await page.locator('.spin-window').press('Home');
       await page.waitForFunction(()=>document.querySelector('.spin-window img')?.src.includes('Truck_High_36?'));
       await page.locator('.spin-ruler button').last().click();
       await page.waitForFunction(()=>document.querySelector('.spin-window img')?.src.includes('Truck_High_35?'));
       await page.locator('.spin-expand').click();
       assert.equal(await page.locator('dialog[open] .spin-window img').count(),1);
       await page.locator('dialog[open] .spin-zoom').click();
       assert.equal(await page.locator('.spin-zoom').getAttribute('aria-pressed'),'true');
       await page.keyboard.press('Escape');
       await page.locator('dialog[open]').waitFor({state:'detached'});
       for(const [n,prefix] of [[1,'320_NA'],[2,'MD6250']]){
        await page.locator('.spin-nav button').nth(n).click();
        await page.waitForFunction(id=>document.querySelector('.spin-window img')?.src.includes(id),prefix,{timeout:15000});
        if(lang==='')await page.locator('.spin-body').screenshot({path:path.join(out,repo+'-machine-'+n+'.png')});
       }
       if(!lang){
        const bay=page.locator('.model-bay');await bay.scrollIntoViewIfNeeded();
        await page.locator('.model-bay.live canvas').waitFor();
        await page.waitForFunction(()=>document.querySelector('.model-grab canvas').width>300);
        console.log('PISTON RENDERER',await bay.getAttribute('data-renderer'));
        await bay.screenshot({path:path.join(out,repo+'-piston.png')});
        await page.locator('[data-part="1"]').click();
        await page.locator('.part-key button').first().waitFor();
        await page.waitForTimeout(1100);
        await bay.screenshot({path:path.join(out,repo+'-exploded.png')});
        await page.locator('#trade-map').scrollIntoViewIfNeeded();
        await page.locator('[data-map="ready"]').waitFor();
        await page.locator('.globe-view').screenshot({path:path.join(out,repo+'-map.png')});
       }
       console.log("PASS dock, official 360 frames, model selection, fullscreen",lang||"fa/");
      }
      for(const lang of ["","en/"]){
       await page.goto(start+lang+"products/",{waitUntil:"domcontentloaded"});
       await page.waitForFunction(()=>document.body.dataset.ready==="true");
       assert.equal(await page.locator('input[type="search"], [role=search]').count(),0);
       assert.equal(await page.locator('.product-card[href*="categories/rail/"]').count(),1);
       await page.goto(start+lang+"request-quote/",{waitUntil:"domcontentloaded"});
       await page.waitForURL(start+lang+'contact-us/');
       assert.equal(await page.locator('#rfq-form').count(),0);
      }
      console.log("PASS retired RFQ redirects to contact");
     }
    }finally{await context.close()}
   }
  }finally{await browser.close()}
 }finally{server.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
