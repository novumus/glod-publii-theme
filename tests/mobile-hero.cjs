const assert=require('assert/strict'),path=require('path'),fs=require('fs');
const {chromium}=require(process.env.NODE_DEPENDENCIES?path.join(process.env.NODE_DEPENDENCIES,'playwright'):'playwright');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||chromium.executablePath()});try{
 const page=await browser.newPage(),errors=[],results=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [360,414,600,767,768,1024,1440])for(const variant of ['list-en','list-en-portrait']){
  await page.setViewportSize({width,height:1000});await page.goto('http://127.0.0.1:4173/'+variant+'/story-1.html');
  const img=await page.locator('.g-post-hero>img').evaluate(el=>({w:el.clientWidth,h:el.clientHeight,nw:el.naturalWidth,nh:el.naturalHeight,fit:getComputedStyle(el).objectFit}));assert(img.nw>0);
  if(width<768){assert.equal(img.fit,'contain');assert(Math.abs(img.w/img.h-img.nw/img.nh)<.02);}else assert.equal(img.fit,'cover');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));results.push({width,variant});
 }
 for(const width of [360,768,1024,1440])for(const variant of ['list-en-hero-copy','list-en-hero-long']){
  await page.setViewportSize({width,height:1000});await page.goto('http://127.0.0.1:4173/'+variant+'/');assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('.g-hero-content h1').count(),1);assert.equal(await page.locator('.g-intro h2').count(),1);
  assert.equal(await page.locator('.g-hero-content').evaluate(el=>getComputedStyle(el).textAlign),'left');
  assert(await page.locator('.g-hero-content').evaluate(el=>{const content=el.getBoundingClientRect(),hero=el.closest('figure').getBoundingClientRect();return content.top>=hero.top&&content.bottom<=hero.bottom+1;}));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));results.push({width,variant});
 }
 await page.setViewportSize({width:1440,height:1000});await page.goto('http://127.0.0.1:4173/list-en-hero-copy/');await page.screenshot({path:'docs/preview-hero-copy.png',fullPage:true});
 await page.setViewportSize({width:360,height:900});await page.goto('http://127.0.0.1:4173/list-en/story-1.html');await page.screenshot({path:'docs/preview-article-mobile.png',fullPage:true});
 const nc=await browser.newContext({javaScriptEnabled:false}),np=await nc.newPage();await np.goto('http://127.0.0.1:4173/list-en-hero-copy/');assert(await np.locator('.g-hero-content h1').isVisible());await nc.close();assert.deepEqual(errors,[]);
 fs.writeFileSync('tests/mobile-hero-results.json',JSON.stringify({passed:true,cases:results,noJs:true,errors},null,2));console.log('PASS: 22 mobile image/desktop regression and homepage hero-copy layout cases, long copy, single h1 and no-JS.');
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
