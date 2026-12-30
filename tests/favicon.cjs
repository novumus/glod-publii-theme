const assert=require('assert/strict'),path=require('path'),fs=require('fs');
const {chromium}=require(process.env.NODE_DEPENDENCIES?path.join(process.env.NODE_DEPENDENCIES,'playwright'):'playwright');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||chromium.executablePath()});try{
 const page=await browser.newPage(),results=[];
 for(const variant of ['list-en-favicon-png','list-en-favicon-svg','list-en-favicon-ico','grid-en-favicon-relative-index']) {
  for(const route of ['','story-1.html','about.html','tags/field-notes/','authors/alex/','page/2/','404.html']) {
   await page.goto('http://127.0.0.1:4173/'+variant+'/'+route);
   const icon=page.locator('head link[rel="icon"]');assert.equal(await icon.count(),1);
   const url=await icon.evaluate(el=>el.href),res=await page.request.get(url);assert(res.ok(),url);assert(url.includes('/'+variant+'/media/website/favicon.'));
   const dimensions=await page.evaluate(url=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve([img.naturalWidth,img.naturalHeight]);img.onerror=()=>reject(new Error('Icon decoding failed'));img.src=url;}),url);assert.deepEqual(dimensions,[32,32]);
   assert.equal(await page.locator('head link[rel="apple-touch-icon"]').count(),variant.includes('-png')?1:0);
   if(variant.includes('-png')){const apple=await page.locator('head link[rel="apple-touch-icon"]').evaluate(el=>el.href);assert((await page.request.get(apple)).ok());}
   results.push({variant,route});
  }
 }
 await page.goto('http://127.0.0.1:4173/list-en-empty/');assert.equal(await page.locator('head link[rel="icon"],head link[rel="apple-touch-icon"]').count(),0);
 fs.writeFileSync('tests/favicon-results.json',JSON.stringify({passed:true,cases:results,noIcon:true},null,2));console.log('PASS: 28 page/format combinations, PNG/SVG/ICO decoding, optional Apple icon, relative/subdirectory URLs and empty configuration.');
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
