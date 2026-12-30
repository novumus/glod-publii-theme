const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const deps=process.env.NODE_DEPENDENCIES;
const {chromium}=require(deps?path.join(deps,'playwright'):'playwright');
const base='http://127.0.0.1:4173';
let activeBrowser;
(async()=>{
 const browser=activeBrowser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || chromium.executablePath()});
 const results=[],errors=[]; console.log('Browser checks started');
 for(const variant of ['list-en','grid-sv-dark','grid-en-relative-index','list-en-empty','list-en-plugins']) {
  const context=await browser.newContext();const page=await context.newPage();
  page.on('pageerror',e=>errors.push(variant+': '+e.message));
  page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))errors.push(r.status()+' '+r.url());});
  for(const width of [360,768,1024,1440]) {
   await page.setViewportSize({width,height:1000});await page.goto(base+'/'+variant+'/',{waitUntil:'load'});
   assert.equal(await page.locator('h1').count(),1);if(await page.locator('.g-page-link').count())assert.equal(await page.locator('.g-page-link').first().evaluate(el=>getComputedStyle(el).borderTopWidth),'0px');
   if(variant==='list-en') {assert.equal(await page.locator('.g-home-hero img').count(),1);assert.equal(Math.round(await page.locator('.g-home-hero').evaluate(el=>el.getBoundingClientRect().width)),width);assert(await page.locator('.g-home-hero').evaluate(el=>Math.abs(el.getBoundingClientRect().top-document.querySelector('.g-header').getBoundingClientRect().bottom)<1));assert.equal(await page.locator('.g-card img.g-avatar').count(),3);}
   if(variant.startsWith('list')&&!variant.includes('empty')) assert.equal(await page.locator('.g-layout-list .g-card').first().evaluate(el=>getComputedStyle(el).borderTopWidth),'0px');
   await page.evaluate(()=>scrollTo(0,600));
   assert.equal(Math.round(await page.locator('.g-header').evaluate(el=>el.getBoundingClientRect().top)),0);
   if(await page.evaluate(()=>scrollY>12))await page.waitForFunction(()=>document.querySelector('.g-header').classList.contains('is-scrolled'));
   await page.evaluate(()=>scrollTo(0,0));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+variant+' '+width);
   assert.equal(await page.locator('.g-card').count(),variant.includes('empty')?0:3);
   if(variant.startsWith('grid')&&!variant.includes('empty')){
    const boxes=await page.locator('.g-item').evaluateAll(items=>items.map(i=>({x:i.offsetLeft,y:i.offsetTop})));
    const expected=width>=1200?3:width>=768?2:1;assert.equal(boxes.filter(b=>b.y===boxes[0].y).length,expected);
   }
   if(width===360){
    const toggle=page.locator('.g-menu-toggle');assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    await toggle.click();assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    await page.locator('#g-nav summary').focus();await page.keyboard.press('Enter');assert(await page.locator('#g-nav details').evaluate(d=>d.open));
    await page.keyboard.press('Escape');assert(!(await page.locator('#g-nav details').evaluate(d=>d.open)));
    await page.keyboard.press('Escape');assert.equal(await toggle.getAttribute('aria-expanded'),'false');assert(await toggle.evaluate(el=>el===document.activeElement));
   }
   assert.equal(await page.locator('.g-footer-name').count(),0);
   assert(await page.locator('.g-footer-menu').first().evaluate(el=>{const a=el.children[0].getBoundingClientRect(),b=el.children[1].getBoundingClientRect();return Math.abs(a.left-b.left)<1&&b.top>=a.bottom;}));
   if(await page.locator('.g-rss-icon').count())assert(await page.locator('.g-rss-icon').evaluate(el=>!!el.closest('.g-social')));
   results.push({variant,width,overflow:false});
  }
  if(!variant.includes('empty')){
   for(const file of ['story-1.html','story-2.html','story-5.html','story-6.html','about.html','tags/field-notes/','tags/empty-topic/','authors/alex/','page/2/','404.html']){
    await page.goto(base+'/'+variant+'/'+file,{waitUntil:'load'});
    for(const width of [360,768,1024,1440]){await page.setViewportSize({width,height:1000});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+file+' '+width);}
    if(file==='about.html'){assert.equal(await page.locator('.g-related,.g-comments,.g-article-heading time').count(),0);}
    if(file==='story-1.html'){assert.equal(await page.locator('.g-prose pre').first().evaluate(el=>getComputedStyle(el).backgroundColor),variant.includes('dark')?'rgb(36, 39, 46)':'rgb(238, 239, 241)');assert.equal(await page.locator('.g-article-heading .g-tags').count(),0);assert.equal(await page.locator('.g-article-footer .g-tags').count(),1);assert(await page.locator('.g-prose').evaluate(el=>Math.abs(el.getBoundingClientRect().width-el.closest('article').getBoundingClientRect().width)<1));assert(await page.locator('.g-post-hero img').getAttribute('srcset'));assert.equal(await page.locator('.g-post-hero img').getAttribute('loading'),'eager');}
    if(file==='story-6.html'){assert.equal(await page.locator('.g-prose pre').count(),2);assert.equal(await page.locator('.g-prose pre').first().evaluate(el=>getComputedStyle(el).backgroundColor),variant.includes('dark')?'rgb(36, 39, 46)':'rgb(238, 239, 241)');}if(file==='story-2.html'){assert.equal(await page.locator('.g-post-hero').count(),0);assert.equal(await page.locator('.g-post-nav img').count(),1);}
   }
  }
  await page.goto(base+'/'+variant+'/');
  const links=await page.locator('a[href]').evaluateAll(as=>[...new Set(as.map(a=>a.href).filter(u=>u.startsWith(location.origin)&&!u.includes('#')))]);
  for(const link of links){const res=await context.request.get(link);assert(res.ok(),'broken '+link);}
  if(variant.includes('-sv'))assert((await page.locator('h1').innerText()).includes('Senaste'));
  console.log('PASS '+variant); await context.close();
 }
 const context=await browser.newContext({colorScheme:'dark'}),page=await context.newPage();
 await page.goto(base+'/list-en/');assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(24, 27, 32)');
 await page.locator('#g-mode').click();assert.equal(await page.locator('.g-header').evaluate(el=>getComputedStyle(el).color),'rgb(36, 39, 45)');await page.reload();assert.equal(await page.locator('html').getAttribute('data-mode'),'light');
 assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(250, 249, 246)');
 await page.locator('#g-mode').click();assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(24, 27, 32)');
 await context.close();
 const denied=await browser.newContext();await denied.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('denied')}}));const dp=await denied.newPage();await dp.goto(base+'/list-en/');await dp.locator('#g-mode').click();await dp.locator('#g-mode').click();assert.equal(await dp.locator('html').getAttribute('data-mode'),'dark');await denied.close();
 const nojs=await browser.newContext({javaScriptEnabled:false,colorScheme:'dark'});const np=await nojs.newPage();await np.setViewportSize({width:360,height:900});await np.goto(base+'/list-en/');assert(await np.locator('#g-nav').isVisible());await np.locator('#g-nav summary').click();assert(await np.locator('#g-nav details').evaluate(d=>d.open));assert.equal(await np.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(24, 27, 32)');await nojs.close();
 const logoContext=await browser.newContext({colorScheme:'light'});const lp=await logoContext.newPage();
 for(const width of [360,768,1024,1440]) {
  await lp.setViewportSize({width,height:900});await lp.goto(base+'/list-en-logo/');
  assert(await lp.locator('.g-site-name').isVisible());assert(await lp.locator('.g-logo-light').isVisible());assert(!(await lp.locator('.g-logo-dark').isVisible()));
  assert(await lp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===1440){assert.equal(Math.round(await lp.locator('.g-logo-light').evaluate(el=>el.getBoundingClientRect().width)),100);assert(await lp.locator('.g-brand').evaluate(el=>{const img=el.querySelector('.g-logo-light').getBoundingClientRect(),name=el.querySelector('.g-site-name').getBoundingClientRect();return name.left-img.right>=0&&name.left-img.right<=9;}));}
  await lp.locator('#g-mode').click();await lp.locator('#g-mode').click();
  assert(await lp.locator('.g-logo-dark').isVisible());
  await lp.evaluate(()=>localStorage.clear());
 }
 await logoContext.close();
 const widthContext=await browser.newContext();const widthPage=await widthContext.newPage();
 await widthPage.goto(base+'/list-en/');
 await widthPage.setViewportSize({width:1600,height:1000});
 for(const size of [960,1440]) {
  await widthPage.evaluate(n=>document.documentElement.style.setProperty('--page-width',n+'px'),size);
  assert.equal(Math.round(await widthPage.locator('main.container').evaluate(el=>el.getBoundingClientRect().width)),size);
  assert.equal(Math.round(await widthPage.locator('.g-home-hero').evaluate(el=>el.getBoundingClientRect().width)),1600);
 }
 assert.equal(await widthPage.locator('.g-article-footer .g-tags a').count(),0);
 await widthContext.close();
 const settingsContext=await browser.newContext();const settingsPage=await settingsContext.newPage();
 await settingsPage.goto(base+'/list-en-settings/');assert.equal(await settingsPage.locator('.g-site-name').count(),0);assert.equal(await settingsPage.locator('h1').innerText(),'Custom journal');
 assert.equal(await settingsPage.locator('.g-footer-name').count(),0);assert.equal(await settingsPage.locator('.g-social li').count(),3);assert(await settingsPage.locator('.g-social').evaluate(el=>{const a=el.children[0].getBoundingClientRect(),b=el.children[1].getBoundingClientRect();return Math.abs(a.left-b.left)<1&&b.top>=a.bottom;}));assert(await settingsPage.locator('.g-rss-icon').getAttribute('aria-label'));await settingsPage.setViewportSize({width:360,height:900});assert(await settingsPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await settingsPage.goto(base+'/list-en-settings/story-1.html');assert.equal(await settingsPage.locator('.g-post-hero,.g-article-meta .g-byline,.g-published,.g-article-footer,.g-post-nav,.g-related,.g-comments').count(),0);
 await settingsPage.goto(base+'/list-en-settings/about.html');assert.equal(await settingsPage.locator('h1,.g-hero').count(),0);
 await settingsPage.goto(base+'/list-en-settings/authors/alex/');assert.equal(await settingsPage.locator('.g-archive-description').count(),0);
 await settingsPage.goto(base+'/list-en-settings/tags/field-notes/');assert.equal(await settingsPage.locator('.g-archive-description').count(),0);
 await settingsContext.close();
 const footerContext=await browser.newContext();const fp=await footerContext.newPage();
 for(const width of [360,768,1024,1440]) {
  await fp.setViewportSize({width,height:900});await fp.goto(base+'/list-en-footer/');
  assert(await fp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(await fp.locator('.g-footer-logo').count(),1);assert((await fp.locator('.g-footer-logo').getAttribute('src')).endsWith('footer-logo.png'));
  assert.equal(await fp.locator('.g-footer-copy strong').innerText(),'curious minds');
  assert.equal(await fp.locator('.g-footer-contact a[href^="mailto:"]').count(),1);assert.equal(await fp.locator('.g-footer-contact a[href^="tel:"]').count(),1);
  assert.equal(await fp.locator('.g-footer-links h2').textContent(),'Utforska');assert.equal(await fp.locator('.g-footer-contact h2').textContent(),'Kontakta oss');assert.equal(await fp.locator('.g-footer-follow h2').textContent(),'Sociala kanaler');assert.equal(await fp.locator('.g-social-icon').count(),9);assert.equal(await fp.locator('.g-footer-links').count(),1);assert.equal(await fp.locator('.g-footer-follow .g-social li').count(),12);
  assert.equal(await fp.locator('.g-footer-bottom p').innerText(),'© 2026 Glöd journal');
  await fp.locator('.g-back-top').click();await fp.waitForFunction(()=>scrollY===0);
 }
 await fp.setViewportSize({width:1440,height:900});await fp.goto(base+'/list-en-footer/');await fp.locator('.g-footer').screenshot({path:'docs/preview-footer.png'});
 await fp.goto(base+'/list-en-footer-off/');assert.equal(await fp.locator('.g-footer-logo,.g-footer-contact,.g-footer-links,.g-footer-follow').count(),0);assert.equal(await fp.locator('.g-footer-copy strong').count(),1);
await fp.goto(base+'/list-en-social-only/');assert.equal(await fp.locator('.g-footer-follow').count(),1);assert.equal(await fp.locator('.g-social li').count(),1);assert.equal(await fp.locator('.g-social-instagram svg').count(),1);assert.equal(await fp.locator('.g-social-facebook,.g-rss-icon').count(),0);
 await footerContext.close();
 const shots=await browser.newContext({viewport:{width:1440,height:1100}});const sp=await shots.newPage();await sp.goto(base+'/list-en/');await sp.screenshot({path:'docs/preview-list.png',fullPage:true});await sp.goto(base+'/list-en/story-1.html');await sp.screenshot({path:'docs/preview-article.png',fullPage:true});await sp.goto(base+'/grid-sv-dark/');await sp.screenshot({path:'docs/preview-grid-dark.png',fullPage:true});await sp.setViewportSize({width:360,height:900});await sp.screenshot({path:'docs/preview-mobile.png',fullPage:true});await shots.close();
 const pluginPage=await browser.newPage();await pluginPage.goto(base+'/list-en-plugins/story-1.html');assert.equal(await pluginPage.locator('.reading-time').count(),1);assert.equal(await pluginPage.locator('.g-comments').count(),1);await pluginPage.locator('.gallery a').click();await pluginPage.locator('.pswp--open.pswp--ui-visible').waitFor();await pluginPage.waitForTimeout(400);await pluginPage.keyboard.press('Escape');await pluginPage.locator('.pswp--open').waitFor({state:'detached'});await pluginPage.close();
 await browser.close();assert.deepEqual(errors,[]);fs.writeFileSync('tests/browser-results.json',JSON.stringify({passed:true,cases:results,errors},null,2));console.log('PASS: 20 layout/viewport combinations; article/archive/page routes, links, menus, modes, storage denial and no-JS.');
})().catch(async e=>{console.error(e);if(activeBrowser)await activeBrowser.close();process.exitCode=1});
