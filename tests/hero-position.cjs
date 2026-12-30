const assert=require('assert/strict'),path=require('path'),fs=require('fs');
const {chromium}=require(process.env.NODE_DEPENDENCIES?path.join(process.env.NODE_DEPENDENCIES,'playwright'):'playwright');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||chromium.executablePath()});try{
 const context=await browser.newContext(),page=await context.newPage(),errors=[],results=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [360,768,1024,1440])for(const scheme of ['light','dark'])for(const route of ['list-en/','list-en/story-1.html','list-en-page-hero/about.html']){
  await page.setViewportSize({width,height:900});await page.emulateMedia({colorScheme:scheme});await page.goto('http://127.0.0.1:4173/'+route);
  const geometry=await page.locator('.g-home-hero').evaluate(el=>({top:el.getBoundingClientRect().top,width:el.getBoundingClientRect().width,headerBottom:document.querySelector('.g-header').getBoundingClientRect().bottom,filter:getComputedStyle(document.querySelector('.g-header')).backdropFilter}));
  assert(Math.abs(geometry.top-geometry.headerBottom)<1);assert.equal(Math.round(geometry.width),width);assert.equal(geometry.filter,'none');
  await page.evaluate(()=>scrollTo(0,100));await page.waitForFunction(()=>document.querySelector('.g-header').classList.contains('is-scrolled'));
  assert(await page.locator('.g-home-hero').evaluate(el=>el.getBoundingClientRect().top<document.querySelector('.g-header').getBoundingClientRect().bottom));
  assert.equal(Math.round(await page.locator('.g-header').evaluate(el=>el.getBoundingClientRect().top)),0);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  results.push({width,scheme,route});
 }
 await page.setViewportSize({width:1440,height:1000});await page.emulateMedia({colorScheme:'light'});await page.goto('http://127.0.0.1:4173/list-en/');await page.screenshot({path:'docs/preview-list.png',fullPage:true});await page.goto('http://127.0.0.1:4173/list-en/story-1.html');await page.screenshot({path:'docs/preview-article.png',fullPage:true});
 await page.goto('http://127.0.0.1:4173/list-en-settings/about.html');assert.equal(await page.locator('.g-page-hero').count(),0);
 await context.close();const nc=await browser.newContext({javaScriptEnabled:false}),np=await nc.newPage();await np.goto('http://127.0.0.1:4173/list-en/');assert(await np.locator('.g-home-hero').evaluate(el=>Math.abs(el.getBoundingClientRect().top-document.querySelector('.g-header').getBoundingClientRect().bottom)<1));await nc.close();assert.deepEqual(errors,[]);
 fs.writeFileSync('tests/hero-position-results.json',JSON.stringify({passed:true,cases:results,noJs:true,disabledPageHero:true,errors},null,2));console.log('PASS: 24 hero position/scroll cases, homepage/post/Page, light/dark, 4 widths, no-JS and disabled Page hero.');
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
