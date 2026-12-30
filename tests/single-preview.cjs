/* Run with Publii's Electron in Node mode. Uses only an isolated fixture site. */
const fs = require('fs');
const path = require('path');
const assert = require('assert/strict');
const app = '/Applications/Publii.app/Contents/Resources/app.asar';
const Renderer = require(app + '/back-end/modules/render-html/renderer.js');
const root = path.resolve(__dirname, '..');
const sites = path.join(root, 'tests/generated');
process.send = () => {};
(async () => {
    for (const type of ['post', 'page']) {
      const siteName = type === 'post' ? 'preview-en-article' : 'list-en-page-title';
      const site = path.join(sites, siteName);
      const config = JSON.parse(fs.readFileSync(path.join(site, 'input/config/site.config.json'), 'utf8'));
      const id = type === 'post' ? 1 : 10;
      for (const showHero of [1, 0]) {
        const postData = {
            id, postID: id, title: 'Preview with a featured image', slug: 'story-1',
            author: 1, text: '<p>A preview of an article still being edited.</p>',
            tags: ['Field notes'], status: 'published', template: '',
            creationDate: Date.UTC(2026, 9, 28),
            modificationDate: Date.UTC(2026, 9, 29),
            additionalData: {editor: 'tinymce'},
            featuredImage: true,
            featuredImageFilename: 'landscape.png',
            featuredImageData: {alt: 'A mountain landscape', caption: '', credits: ''},
            postViewSettings: {showHero}, pageViewSettings: {showFeatureImage: showHero, showTitle: 1}
        };
        const renderer = new Renderer(path.join(sites, 'app-' + siteName), sites, config, id, postData);
        const result = await renderer.render(true, type);
        assert.equal(result, true);
        await new Promise(resolve => setTimeout(resolve, 150));
        const html = fs.readFileSync(path.join(site, 'preview/preview.html'), 'utf8');
        assert.equal(html.includes(type === 'post' ? 'g-post-hero' : 'g-page-hero'), Boolean(showHero));
        assert.equal(html.includes('g-feature-title-content'), Boolean(showHero));
        assert.equal((html.match(/<h1>/g) || []).length, 1);
    }
    }
    console.log('PASS: native post and page Preview show featured images and title overlays, and respect the disabled-image option.');
})().catch(error => { console.error(error); process.exitCode = 1; });
