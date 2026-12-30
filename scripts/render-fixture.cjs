/* Run using Publii's Electron in Node mode. Writes only tests/generated/. */
const fs = require('fs');
const path = require('path');
const app = process.env.PUBLII_ASAR || '/Applications/Publii.app/Contents/Resources/app.asar';
const R = require(app + '/back-end/modules/render-html/renderer.js');
const DB = require(app + '/node_modules/better-sqlite3');
const root = path.resolve(__dirname, '..');
const base = path.join(root, 'tests/generated');
const variant = process.argv[2] || 'list-en';
const name = variant;
const input = path.join(base, name, 'input');
fs.rmSync(path.join(base,name), {recursive:true,force:true});
for (const dir of ['config','themes','languages','root-files','media/posts/1/responsive','media/files','media/website','media/authors','media/tags','media/pages']) fs.mkdirSync(path.join(input,dir),{recursive:true});
fs.cpSync(path.join(root,'glod'), path.join(input,'themes/glod'),{recursive:true});
const config = structuredClone(require(app + '/config/AST.currentSite.config.js'));
config.name=name; config.displayName='Glöd'; config.theme='glod';
config.domain='http://127.0.0.1:4173/'+name;
config.language=variant.includes('-sv')?'sv':'en-gb';
config.advanced.metaDescription='A considered space for stories, ideas and everyday discoveries.';
config.advanced.displayEmptyTags=true; config.advanced.postsListingOrder='DESC';config.advanced.postsListingOrderBy='created_at';
config.advanced.urls.addIndex=variant.includes('index');
config.deployment.relativeUrls=variant.includes('relative');
const write=(p,o)=>fs.writeFileSync(path.join(input,p),JSON.stringify(o,null,2));
write('config/site.config.json',config);
write('config/theme.config.json',{config:{postsPerPage:3,tagsPostsPerPage:3,authorsPostsPerPage:3,logo:variant.includes('-logo')?'media/website/avatar.png':''},customConfig:{layout:variant.startsWith('grid')?'grid':'list',colorMode:variant.includes('dark')?'dark':'system',showUpdated:true,heroImage:variant==='list-en'?'media/website/hero.png':'',heroAlt:'An illustrated mountain landscape',logoWidth:'280',darkLogo:variant.includes('-logo')?'media/website/hero.png':''}});
if(variant.startsWith('grid-en-compact-'))write('config/theme.config.json',{
 config:{postsPerPage:variant.endsWith('-asymmetric')?6:4},
 customConfig:{layout:'grid',gridCardFormat:variant.split('-').at(-1),heroImage:'media/website/hero.png',heroTitle:'Glöd',heroTagline:'<h1 style="text-align: center">nylle</h1><h2 style="text-align: center">Watch, Read, Listen, Learn &amp; Enjoy</h2><h5 style="text-align: center">Everything is possible</h5>',magazineLead:true}
});
if(variant.startsWith('latest-background-')) {
 const mode=variant.split('-').at(-1);
 write('config/theme.config.json',{
  config:{postsPerPage:3},
  customConfig:{
   latestNewsBackground:mode,
   latestNewsGlowStrength:'medium',
   latestNewsCustomGlowColours:['glow','aurora'].includes(mode),
   latestNewsGlowLeft:'#d57847',
   latestNewsGlowRight:'#7966ba',
   latestNewsBackgroundImage:'media/website/hero.png'
  }
 });
}
if(variant.startsWith('text-hero-'))write('config/theme.config.json',{
 config:{postsPerPage:3},
 customConfig:{
  heroTitle:variant.endsWith('-tagline')?'':'A text-only welcome',
  heroTagline:variant.endsWith('-title')?'':'<p style="text-align:center"><strong>Stories and discoveries.</strong></p>'
 }
});
if(variant.startsWith('newspaper'))write('config/theme.config.json',{
 config:{postsPerPage:variant.endsWith('-paged')?3:6},
 customConfig:{layout:'newspaper',gridCardFormat:variant.endsWith('-mosaic')?'asymmetric':variant.split('-').at(-1),newspaperArrangement:variant.endsWith('-stacked')?'stacked':'packed',magazineLead:!variant.endsWith('-no-lead')}
});
if(variant.startsWith('article-hero-'))write('config/theme.config.json',{
 config:{postsPerPage:3},
 customConfig:{
  layout:variant.endsWith('-newspaper')?'newspaper':'grid',
  latestArticleAsHero:!variant.endsWith('-off'),
  magazineLead:true,
  heroTitle:'Manual hero title',
  heroTagline:'Manual hero tagline',
  heroImage:'media/website/hero.png'
 }
});
if(variant==='list-en-settings') write('config/theme.config.json',{config:{logo:'media/website/avatar.png',postsPerPage:3},customConfig:{showSiteName:false,text_latest:'Custom journal',footerText:'A long footer paragraph. '.repeat(50),socialOneLabel:'Mastodon',socialOneUrl:'https://example.com/mastodon',socialTwoLabel:'GitHub',socialTwoUrl:'https://example.com/github'},postConfig:{showHero:0,showAuthor:0,showDate:0,showTags:0,showNavigation:0,showRelated:0,showComments:0},pageConfig:{showTitle:0,showFeatureImage:0},authorConfig:{showDescription:0},tagConfig:{showDescription:0}});
if(variant==='list-en-footer'||variant==='list-en-footer-off') write('config/theme.config.json',{config:{logo:'media/website/avatar.png',postsPerPage:3},customConfig:{footerLogo:'media/website/footer-logo.png',footerText:'<h3>Glöd journal</h3><p>Stories, ideas and everyday discoveries.</p><p>A thoughtful space for <strong>curious minds</strong>. Made with care, shared with you.</p>',copyrightText:'© 2026 Glöd journal',text_footerContact:'Kontakta oss',text_footerLinks:'Utforska',text_footerFollow:'Sociala kanaler',social_facebook:'https://example.com/facebook',social_instagram:'https://example.com/instagram',social_x:'https://example.com/x',social_linkedin:'https://example.com/linkedin',social_youtube:'https://example.com/youtube',social_tiktok:'https://example.com/tiktok',social_bluesky:'https://example.com/bluesky',social_mastodon:'https://example.com/mastodon-account',social_github:'https://example.com/github-account',contactName:'Alex Lind',contactPhone:'+46701234567',contactEmail:'hello@example.com',contactAddress:'Storgatan 10\nStockholm, Sverige',socialOneLabel:'Mastodon',socialOneUrl:'https://example.com/mastodon',socialTwoLabel:'GitHub',socialTwoUrl:'https://example.com/github',showFooterLogo:variant!=='list-en-footer-off',showFooterContact:variant!=='list-en-footer-off',showFooterMenu:variant!=='list-en-footer-off',showFooterSocial:variant!=='list-en-footer-off'}});
if(variant==='list-en-social-only') write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{showRss:false,social_instagram:'https://example.com/instagram'}});
if(variant.includes('favicon'))write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{faviconUpload:'media/website/favicon.'+(variant.includes('-svg')?'svg':variant.includes('-ico')?'ico':'png'),appleTouchIcon:variant.includes('-png')?'media/website/apple-touch.png':''}});
if(variant==='list-en-hero-copy'||variant==='list-en-hero-long'||variant==='list-en-hero-no-overlay'||variant==='list-en-hero-rich')write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{disableHeroOverlay:variant==='list-en-hero-no-overlay',heroImage:'media/website/hero.png',heroTitle:variant.includes('-long')?'Thoughtful stories and unexpected discoveries for curious people everywhere':'A place for curious minds',heroTagline:variant==='list-en-hero-rich'?'<p>A <strong>bold</strong> idea with <em>care</em> and <a href="#content">stories</a>.</p><p>A second paragraph.</p>':variant.includes('-long')?'Small discoveries, shared with care. '.repeat(12):'Stories, ideas and everyday discoveries. Make yourself at home.'}});
if(variant.startsWith('list-en-post-title'))write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{postTitleOnImage:true,postTitleImageOverlay:!variant.endsWith('-clear')},postConfig:{showHero:variant.endsWith('-hidden')?0:1}});
if(variant.startsWith('list-en-page-title')||variant.startsWith('templates'))write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{pageTitleOnImage:true,pageTitleImageOverlay:!variant.endsWith('-clear')},pageConfig:{showTitle:variant.endsWith('-hidden')?0:1,showFeatureImage:variant.endsWith('-no-image')?0:1}});
if(variant.startsWith('grid-en-magazine'))write('config/theme.config.json',{config:{postsPerPage:4},customConfig:{layout:variant.endsWith('-list')?'list':'grid',magazineLead:!variant.endsWith('-off')}});
if(variant.startsWith('grid-en-featured'))write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{layout:variant.endsWith('-list')?'list':'grid',featuredLead:!variant.endsWith('-off'),magazineLead:!variant.endsWith('-only')}});
if(variant.startsWith('stack-'))write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{layout:variant.includes('-list')?'list':'grid',magazineLead:!variant.endsWith('-small')},postConfig:{showUpdated:variant.endsWith('-updatedoff')?0:1}});
if(variant.startsWith('templates'))write('config/theme.config.json',{config:{postsPerPage:3},customConfig:{contactFormRecipient:variant==='templates-php'?'owner@example.test':'',contactFormSender:variant==='templates-php'?'website@example.test':'',contactName:variant.endsWith('-empty')?'':'Alex Lind',contactPhone:variant.endsWith('-empty')?'':'+46701234567',contactEmail:variant.endsWith('-empty')?'':'hello@example.com',contactAddress:variant.endsWith('-empty')?'':'Stockholm, Sweden',postTitleOnImage:true,pageTitleOnImage:true},postConfig:{showUpdated:1}});
if(variant.startsWith('preview-en-'))write('config/theme.config.json',{
 config:{postsPerPage:4},
 customConfig:{
  layout:variant.includes('grid')?'grid':'list',
  colorMode:variant.includes('dark')?'dark':'light',
  rounderCardCorners:true,
  magazineLead:variant.includes('grid'),
  latestNewsBackground:variant.includes('grid')?'aurora':'glow',
  latestNewsGlowStrength:'soft',
  heroImage:variant.includes('hero')||variant.endsWith('-list')?'media/website/hero.png':'',
  heroTitle:variant.includes('hero')?'A place for curious minds':'',
  heroTagline:variant.includes('hero')?'<p>Stories, ideas and everyday discoveries. Make yourself at home.</p>':'',
  postTitleOnImage:true,
  postTitleImageOverlay:true,
  footerLogo:'media/website/footer-logo.png',
  footerText:'<h3>Glöd journal</h3><p>Stories, ideas and everyday discoveries.</p><p>A thoughtful space for <strong>curious minds</strong>. Made with care, shared with you.</p>',
  copyrightText:'© 2026 Glöd journal',
  text_footerContact:'Contact',
  text_footerLinks:'Information',
  text_footerFollow:'Follow us',
  contactName:'Alex Lind',
  contactPhone:'+46701234567',
  contactEmail:'hello@example.com',
  contactAddress:'10 Main Street\nStockholm, Sweden',
  social_instagram:'https://example.com/instagram',
  social_bluesky:'https://example.com/bluesky',
  social_github:'https://example.com/github'
 },
 postConfig:{showUpdated:1}
});
write('config/site.plugins.json',{});
write('config/pages.config.json',[{id:10,subpages:[]}]);
fs.mkdirSync(path.join(base,'app-'+name,'plugins'),{recursive:true});
if(variant.includes('plugins')) {
 const pluginRoot=process.env.PUBLII_PLUGINS || path.join(require('os').homedir(),'Documents/Publii/plugins');
 const names=['readingTime','coreLightboxGallery','disqusComments'];
 for(const plugin of names) fs.cpSync(path.join(pluginRoot,plugin),path.join(base,'app-'+name,'plugins',plugin),{recursive:true});
 write('config/site.plugins.json',Object.fromEntries(names.map(n=>[n,true])));
 fs.mkdirSync(path.join(input,'config/plugins'),{recursive:true});
 write('config/plugins/readingTime.json',{contentSelector:'.g-prose',targetSelector:'.g-article-heading',insertMode:'append',enableOnPost:true,enableOnPage:false});
 write('config/plugins/disqusComments.json',{shortname:'',textHeader:'Comments'});
}
if (variant.includes('-sv')) fs.copyFileSync(path.join(root,'translations/sv/glod.lang.json'),path.join(input,'languages/glod.lang.json'));
function item(label,type,link,items=[]){return {label,type,link,items,cssClass:'',target:'',rel:'',title:''};}
write('config/menu.config.json',[{name:'Main',position:'mainMenu',items:[item('Journal','frontpage','/'),item('Explore','internal','#',[item('About','page','10'),item('Notes','tag','1')]),item('About','page','10')]},{name:'Footer',position:'footerMenu',items:[item('About','page','10'),item('Notes','tag','1')]}]);
const db = new DB(path.join(input,'db.sqlite'));
db.exec(fs.readFileSync(app+'/back-end/sql/1.0.0.sql','utf8'));
db.prepare('INSERT INTO authors(id,name,username,config,additional_data) VALUES(1,?,?,?,?)').run('Alex Lind','alex',JSON.stringify({description:'Stories from a curious mind.',avatar:variant==='list-en'?'avatar.png':''}),'{}');
db.prepare('INSERT INTO tags(id,name,slug,description,additional_data) VALUES(1,?,?,?,?)').run('Field notes','field-notes','Small discoveries, collected along the way.','{}');
db.prepare('INSERT INTO tags(id,name,slug,description,additional_data) VALUES(2,?,?,?,?)').run('Empty topic','empty-topic','','{}');
const body='<p>A little space to notice what is already here. These are stories about slower days, good ideas and the places that stay with us.</p><h2>A different perspective</h2><p>Thoughtful typography makes room for the words. <a href="https://getpublii.com/">A useful reference</a>, <strong>a clear thought</strong>, and a quiet moment.</p><blockquote><p>There is always something new to discover when we take the time to look.</p></blockquote><h3>Things to remember</h3><ul><li>Make room for curiosity.</li><li>Keep the small details.</li></ul><hr><h2>Technical notes</h2><pre><code>'+('const meaningfulName = "A long code line"; '.repeat(12))+'</code></pre><table><caption>Example table</caption><thead><tr>'+('<th>A deliberately wide heading</th>'.repeat(8))+'</tr></thead><tbody><tr>'+('<td>Some useful information</td>'.repeat(8))+'</tr></tbody></table><div class="gallery"><figure><a href="'+config.domain+'/media/posts/1/landscape.png" data-size="1200x750"><img src="'+config.domain+'/media/posts/1/landscape.png" width="1200" height="750" alt="Illustrated mountain landscape" loading="lazy"></a><figcaption>Mountains in the evening.</figcaption></figure></div>';
const titles=['The quiet art of paying attention','A notebook for the everyday','Somewhere between the trees','Designing a slower morning','A very long headline about finding inspiration in the most unexpected places and keeping a record of everything we discover','A place to begin'];
if(!variant.includes('empty')) titles.forEach((title,i)=>{
 const id=i+1; const date=Date.UTC(2026,9,28-i,10);
 db.prepare('INSERT INTO posts(id,title,authors,slug,text,featured_image_id,created_at,modified_at,status,template) VALUES(?,?,?,?,?,?,?,?,?,?)').run(id,title,'1','story-'+id,id===6?'A Markdown paragraph with `inline code`.\n\n```javascript\nconst message = \"Hello from Markdown\";\nconsole.log(message);\n```\n\n```\nplain fenced code\n```':body,id===1?1:null,date,date+100000,'published','');
 db.prepare('INSERT INTO posts_tags VALUES(1,?)').run(id);
 db.prepare('INSERT INTO posts_additional_data(post_id,key,value) VALUES(?,?,?)').run(id,'_core',JSON.stringify({editor:id===6?'markdown':'tinymce',mainTag:1}));
});
db.prepare('INSERT INTO posts(id,title,authors,slug,text,created_at,modified_at,status,template) VALUES(10,?,?,?,?,?,?,?,?)').run('About this journal','1','about','<p>This is a static page, separate from blog articles.</p><h2>A thoughtful place</h2>'+(variant.includes('empty')?body.replace(/<div class="gallery">[\s\S]*?<\/div>/g,''):body),Date.now(),Date.now(),'published,is-page','');
db.prepare('INSERT INTO posts_additional_data(post_id,key,value) VALUES(10,?,?)').run('_core',JSON.stringify({editor:'tinymce'}));
// A local SVG illustration avoids network-dependent test images.
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#c3d9d5"/><stop offset="1" stop-color="#f2dcc0"/></linearGradient></defs><path fill="url(#s)" d="M0 0h1200v750H0z"/><circle fill="#f7e3b2" cx="850" cy="210" r="85"/><path fill="#75918b" d="M0 480 330 180 670 530 940 280 1200 480V750H0z"/><path fill="#344e4b" d="M0 620 430 390 780 690 1200 450V750H0z"/></svg>';
if(variant==='list-en-portrait')svg=svg.replace('width="1200" height="750"','width="600" height="900"');
fs.writeFileSync(path.join(input,'media/posts/1/landscape.svg'),svg);
if(!variant.includes('empty')) db.prepare('INSERT INTO posts_images(id,post_id,url,title,caption,additional_data) VALUES(1,1,?,?,?,?)').run('landscape.svg','','',JSON.stringify({alt:'Layered mountains beneath a pale sky',caption:'An illustrated landscape. Fixture artwork.',credits:''}));
if(variant.startsWith('grid-en-featured')&&!variant.endsWith('-none')){db.prepare("UPDATE posts SET status='published,featured' WHERE id=4").run();if(variant.endsWith('-all'))db.prepare("UPDATE posts SET status='published,featured' WHERE id<=6").run();if(variant.endsWith('-multi'))db.prepare("UPDATE posts SET status='published,featured' WHERE id=2").run();}
if(variant.startsWith('grid-en-featured-flags')){
 db.prepare("UPDATE posts SET status='published,hidden,featured' WHERE id=2").run();
 db.prepare("UPDATE posts SET status='published,excluded_homepage,featured' WHERE id=4").run();
 db.prepare("UPDATE posts SET status='published,excluded_homepage' WHERE id=5").run();
}
if(variant.startsWith('stack-')){
 db.prepare("UPDATE posts SET status='published,featured' WHERE id IN (1,4)").run();
 db.prepare('UPDATE posts SET modified_at=created_at+259200000 WHERE id=1').run();
 db.prepare('UPDATE posts SET modified_at=created_at WHERE id=3').run();
 if(variant.endsWith('-flags')){
  db.prepare("UPDATE posts SET status='published,hidden,featured' WHERE id=1").run();
  db.prepare("UPDATE posts SET status='published,excluded_homepage,featured' WHERE id=4").run();
 }
}
if(variant.startsWith('templates')){
 db.prepare("UPDATE posts SET template='reading' WHERE id=1").run();
 db.prepare("UPDATE posts SET template='fullwidth' WHERE id=2").run();
 db.prepare("UPDATE posts SET template='sidebar' WHERE id=3").run();
 db.prepare("UPDATE posts SET template='landing' WHERE id=10").run();
 for(const [id,slug] of [[11,'reading'],[12,'fullwidth'],[13,'contact']]){
  db.prepare('INSERT INTO posts(id,title,authors,slug,text,created_at,modified_at,status,template) VALUES(?,?,?,?,?,?,?,?,?)').run(id,slug+' page','1','page-'+slug,body,Date.UTC(2026,9,28),Date.UTC(2026,9,29),'published,is-page',slug);
  db.prepare('INSERT INTO posts_additional_data(post_id,key,value) VALUES(?,?,?)').run(id,'_core',JSON.stringify({editor:'tinymce'}));
 }
 if(variant==='templates-php')db.prepare("UPDATE posts SET template='contactform' WHERE id=13").run();
 write('config/pages.config.json',[10,11,12,13].map(id=>({id,subpages:[]})));
}
if(variant.startsWith('newspaper')){
 db.prepare('INSERT INTO tags(id,name,slug,description,additional_data) VALUES(3,?,?,?,?)').run('Other stories','other-stories','','{}');
 db.prepare('DELETE FROM posts_tags WHERE post_id=5').run();
 db.prepare('INSERT INTO posts_tags VALUES(3,5)').run();
 db.prepare("UPDATE posts_additional_data SET value=? WHERE post_id=5 AND key='_core'").run(JSON.stringify({editor:'tinymce',mainTag:3}));
 if(variant.endsWith('-mosaic')){
  db.prepare('DELETE FROM posts_tags WHERE post_id=3').run();
  db.prepare('INSERT INTO posts_tags VALUES(3,3)').run();
  db.prepare("UPDATE posts_additional_data SET value=? WHERE post_id=3 AND key='_core'").run(JSON.stringify({editor:'tinymce',mainTag:3}));
 }

}
if(variant==='article-hero-no-image')db.prepare('UPDATE posts SET featured_image_id=NULL WHERE id=1').run();
if(variant.startsWith('preview-en-')){
 const previewText='<p>A little space to notice what is already here. These are stories about slower days, good ideas and the places that stay with us.</p><h2>A different perspective</h2><p>Thoughtful typography makes room for the words. A good story starts with a small observation, an unexpected conversation or a walk without a destination.</p><blockquote><p>There is always something new to discover when we take the time to look.</p></blockquote><h2>Notes worth keeping</h2><p>Write things down, leave room for curiosity and come back with fresh eyes. The details you notice today may become the story you share tomorrow.</p><h3>A little code</h3><pre><code>const journal = {\n  title: &quot;Everyday discoveries&quot;,\n  published: true\n};</code></pre><h3>At a glance</h3><table><thead><tr><th>Format</th><th>Purpose</th><th>Style</th></tr></thead><tbody><tr><td>Journal</td><td>Everyday stories</td><td>Personal</td></tr><tr><td>Guide</td><td>Useful ideas</td><td>Practical</td></tr></tbody></table><p>Small discoveries, collected along the way.</p>';
 db.prepare('UPDATE posts SET text=?, modified_at=created_at+259200000 WHERE id=1').run(previewText);
}
db.close();
process.send=()=>{};
(async()=>{
 const sharp=require(app+'/node_modules/sharp');
 const faviconPng=await sharp(Buffer.from(svg)).resize(32,32).png().toBuffer();fs.writeFileSync(path.join(input,'media/website/favicon.png'),faviconPng);
 await sharp(Buffer.from(svg)).resize(180,180).png().toFile(path.join(input,'media/website/apple-touch.png'));
 fs.writeFileSync(path.join(input,'media/website/favicon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#ac2635"/></svg>');
 const ico=Buffer.alloc(22);ico.writeUInt16LE(1,2);ico.writeUInt16LE(1,4);ico[6]=32;ico[7]=32;ico.writeUInt16LE(1,10);ico.writeUInt16LE(32,12);ico.writeUInt32LE(faviconPng.length,14);ico.writeUInt32LE(22,18);fs.writeFileSync(path.join(input,'media/website/favicon.ico'),Buffer.concat([ico,faviconPng]));
 await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="360" height="120"><text x="0" y="90" font-family="Helvetica,sans-serif" font-size="100" font-weight="bold" fill="white">GLÖD</text></svg>')).png().toFile(path.join(input,'media/website/footer-logo.png'));
 await sharp(Buffer.from(svg)).resize(1600,700).png().toFile(path.join(input,'media/website/hero.png'));
 await sharp(Buffer.from(svg)).resize(120,120).png().toFile(path.join(input,'media/website/avatar.png'));
 await sharp(Buffer.from(svg)).png().toFile(path.join(input,'media/posts/1/landscape.png'));
 for(const [key,width] of [['sm',480],['md',768],['lg',1200],['xl',1600]]) await sharp(Buffer.from(svg)).resize(width).png().toFile(path.join(input,'media/posts/1/responsive/landscape-'+key+'.png'));
 const imageDB=new DB(path.join(input,'db.sqlite')); imageDB.prepare("UPDATE posts_images SET url='landscape.png' WHERE id=1").run(); if(variant==='list-en-page-hero'||variant==='list-en-settings'||variant.startsWith('list-en-page-title')||variant.startsWith('templates')) {
  fs.mkdirSync(path.join(input,'media/posts/10/responsive'),{recursive:true});fs.copyFileSync(path.join(input,'media/posts/1/landscape.png'),path.join(input,'media/posts/10/landscape.png'));
  for(const key of ['sm','md','lg','xl'])fs.copyFileSync(path.join(input,'media/posts/1/responsive/landscape-'+key+'.png'),path.join(input,'media/posts/10/responsive/landscape-'+key+'.png'));
  imageDB.prepare('INSERT INTO posts_images(id,post_id,url,title,caption,additional_data) VALUES(2,10,?,?,?,?)').run('landscape.png','','',JSON.stringify({alt:'A mountain landscape on a static page',caption:'',credits:''}));imageDB.prepare('UPDATE posts SET featured_image_id=2 WHERE id=10').run();
 }
 if(variant.startsWith('newspaper')){
  fs.mkdirSync(path.join(input,'media/posts/2'),{recursive:true});
  fs.copyFileSync(path.join(input,'media/posts/1/landscape.png'),path.join(input,'media/posts/2/landscape.png'));
  fs.cpSync(path.join(input,'media/posts/1/responsive'),path.join(input,'media/posts/2/responsive'),{recursive:true});
  imageDB.prepare('INSERT INTO posts_images(id,post_id,url,title,caption,additional_data) VALUES(3,2,?,?,?,?)').run('landscape.png','','',JSON.stringify({alt:'Landscape'}));
  imageDB.prepare('UPDATE posts SET featured_image_id=3 WHERE id=2').run();
 }
 if(variant==='newspaper-mosaic'){
  for(const id of [3,4,5,6]){
   fs.cpSync(path.join(input,'media/posts/2'),path.join(input,'media/posts/'+id),{recursive:true});
   imageDB.prepare('INSERT INTO posts_images(id,post_id,url,title,caption,additional_data) VALUES(?,?,?,?,?,?)').run(100+id,id,'landscape.png','','',JSON.stringify({alt:'Landscape'}));
   imageDB.prepare('UPDATE posts SET featured_image_id=? WHERE id=?').run(100+id,id);
  }
 }
 if(variant.startsWith('preview-en-')){
  imageDB.prepare('UPDATE posts_images SET additional_data=? WHERE id=1').run(JSON.stringify({alt:'Mountains beneath a pale evening sky',caption:'A quiet mountain landscape.',credits:''}));
  for(const id of [2,3,4,5,6]){
   fs.mkdirSync(path.join(input,'media/posts/'+id),{recursive:true});
   fs.copyFileSync(path.join(input,'media/posts/1/landscape.png'),path.join(input,'media/posts/'+id+'/landscape.png'));
   fs.cpSync(path.join(input,'media/posts/1/responsive'),path.join(input,'media/posts/'+id+'/responsive'),{recursive:true});
   imageDB.prepare('INSERT INTO posts_images(id,post_id,url,title,caption,additional_data) VALUES(?,?,?,?,?,?)').run(200+id,id,'landscape.png','','',JSON.stringify({alt:'A mountain landscape'}));
   imageDB.prepare('UPDATE posts SET featured_image_id=? WHERE id=?').run(200+id,id);
  }
 }
 imageDB.close();
 const renderer=new R(path.join(base,'app-'+name),base,config);const result=await renderer.render(false);if(result!==true) throw new Error(JSON.stringify(result));
 // Publii's template saves are asynchronous. In this short-lived headless harness,
 // allow them to settle before repeating the renderer's own relative-URL finalizer.
 await new Promise(resolve=>setTimeout(resolve,150));
 if(config.deployment.relativeUrls) await renderer.relativizeUrls();
 console.log('GENERATED '+path.join(base,name,'output'));})().catch(e=>{console.error(e);process.exitCode=1;});
