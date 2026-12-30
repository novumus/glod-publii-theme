/* Capture the current theme from real Publii-generated English preview fixtures. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dependencies = process.env.NODE_DEPENDENCIES;
const {chromium} = require(dependencies ? path.join(dependencies, 'playwright') : 'playwright');
const root = path.resolve(__dirname, '..');
const generated = path.join(root, 'tests/generated');
const captures = [
    {file: 'preview-list.png', variant: 'preview-en-list', width: 1440},
    {file: 'preview-grid-dark.png', variant: 'preview-en-grid-dark', width: 1440},
    {file: 'preview-mobile.png', variant: 'preview-en-grid-dark', width: 390},
    {file: 'preview-hero-copy.png', variant: 'preview-en-hero', width: 1440},
    {file: 'preview-article.png', variant: 'preview-en-article', route: 'story-1.html', width: 1440},
    {file: 'preview-article-mobile.png', variant: 'preview-en-article', route: 'story-1.html', width: 390},
    {file: 'preview-footer.png', variant: 'preview-en-footer', width: 1440, footer: true},
    {file: 'preview-footer-dark.png', variant: 'preview-en-footer-dark', width: 1440, footer: true}
];
(async () => {
    const browser = await chromium.launch({
        executablePath: process.env.CHROMIUM_PATH || chromium.executablePath(),
        headless: true
    });
    try {
        for (const capture of captures) {
            const page = await browser.newPage({viewport: {width: capture.width, height: 1000}, deviceScaleFactor: 1});
            const errors = [];
            const missing = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.route('http://127.0.0.1:4173/**', route => {
                const [, variant, ...parts] = new URL(route.request().url()).pathname.split('/');
                let file = path.resolve(generated, variant, 'output', ...parts);
                if (!file.startsWith(generated + path.sep)) return route.abort();
                if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
                if (!fs.existsSync(file)) {
                    missing.push(file);
                    return route.abort();
                }
                return route.fulfill({path: file});
            });
            await page.goto('http://127.0.0.1:4173/' + capture.variant + '/' + (capture.route || ''));
            await page.locator('img').evaluateAll(images => images.forEach(image => { image.loading = 'eager'; }));
            await page.evaluate(async () => {
                await document.fonts.ready;
                await Promise.all(Array.from(document.images, image => image.decode().catch(() => {})));
            });
            assert.equal(await page.locator('h1').count(), 1, capture.file);
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), capture.file + ' horizontal overflow');
            assert(await page.locator('img').evaluateAll(images => images.every(image => image.naturalWidth > 0)), capture.file + ' broken image');
            const text = await page.locator('body').innerText();
            assert(!/Senaste artiklarna|Läs vidare|Nästa sida|Till toppen|Kontakta oss|Utforska|Sociala kanaler|Sverige|Följ oss/.test(text), capture.file + ' Swedish copy');
            assert.deepEqual(errors, [], capture.file);
            assert.deepEqual(missing, [], capture.file);
            const output = path.join(root, 'docs', capture.file);
            if (capture.footer) {
                // Keep the entire page onscreen so the sticky header cannot cover the footer crop.
                const height = await page.evaluate(() => document.documentElement.scrollHeight);
                await page.setViewportSize({width: capture.width, height: Math.ceil(height + 20)});
                await page.evaluate(() => scrollTo(0, 0));
                await page.locator('.g-footer').screenshot({path: output});
            } else {
                await page.screenshot({path: output, fullPage: true});
            }
            console.log('Saved ' + capture.file);
            await page.close();
        }
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
