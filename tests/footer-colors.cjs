const assert=require('assert/strict'),path=require('path'),fs=require('fs');
const {chromium}=require(process.env.NODE_DEPENDENCIES?path.join(process.env.NODE_DEPENDENCIES,'playwright'):'playwright');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||chromium.executablePath()});try{
 const context=await browser.newContext({colorScheme:'light'}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:4173/list-en-footer/');
 const results=[];
 async function check(label,color){
 for(const selector of ['.g-footer-links h2','.g-footer-contact h2','.g-footer-social h2']){const el=page.locator(selector);if(await el.count()){assert.equal(await el.first().evaluate(el=>getComputedStyle(el).color),'rgb(244, 244, 245)',label);assert.equal(await el.first().evaluate(el=>getComputedStyle(el).fontSize),'14px');}}
 assert.equal(await page.locator('.g-footer-contact .g-footer-icon').first().evaluate(el=>getComputedStyle(el).color),color,label);
 for(const selector of ['.g-footer-menu a','.g-social a','.g-rss-icon','.g-back-top']){const el=page.locator(selector).first();await el.hover();assert.equal(await el.evaluate(el=>getComputedStyle(el).color),color,label+' '+selector);}
 results.push(label);
 }
 await check('system-light','rgb(172, 38, 53)');
 await page.emulateMedia({colorScheme:'dark'});await check('system-dark','rgb(255, 173, 102)');
 await page.locator('#g-mode').click();await check('manual-light','rgb(172, 38, 53)');
 await page.locator('#g-mode').click();await check('manual-dark','rgb(255, 173, 102)');
 await page.emulateMedia({colorScheme:'light'});await check('manual-dark-over-system-light','rgb(255, 173, 102)');
 await page.locator('#g-mode').click();await check('return-system-light','rgb(172, 38, 53)');
 await page.emulateMedia({colorScheme:'dark'});await page.locator('.g-footer').screenshot({path:'docs/preview-footer-dark.png'});
 await page.locator('html').evaluate(el=>{el.style.setProperty('--accent-dark','#aabbcc');});await check('custom-dark-accent','rgb(170, 187, 204)');await context.close();const nojs=await browser.newContext({javaScriptEnabled:false,colorScheme:'dark'}),np=await nojs.newPage();await np.goto('http://127.0.0.1:4173/list-en-footer/');assert.equal(await np.locator('.g-footer-links h2').evaluate(el=>getComputedStyle(el).color),'rgb(244, 244, 245)');results.push('no-js-system-dark');await nojs.close();assert.deepEqual(errors,[]);fs.writeFileSync('tests/footer-color-results.json',JSON.stringify({passed:true,cases:results,errors},null,2));console.log('PASS: footer headings, hover colours, custom accent and colour modes.');
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
