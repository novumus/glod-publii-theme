const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dependencies = process.env.NODE_DEPENDENCIES;
const {chromium} = require(dependencies ? path.join(dependencies, 'playwright') : 'playwright');
(async () => {
    const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || chromium.executablePath(), headless: true});
    try {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.route('http://127.0.0.1:4173/**', route => {
            const [, variant, ...parts] = new URL(route.request().url()).pathname.split('/');
            let file = path.resolve('tests/generated', variant, 'output', ...parts);
            if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
            return fs.existsSync(file) ? route.fulfill({path: file}) : route.abort();
        });
        for (const variant of ['newspaper-rectangle', 'newspaper-square', 'newspaper-mosaic']) {
            await page.setViewportSize({width: 1440, height: 1000});
            await page.goto('http://127.0.0.1:4173/' + variant + '/');
            await page.waitForTimeout(500);
            const boxes = await page.locator('.g-newspaper-group').evaluateAll(elements => elements.map(element => {
                const box = element.getBoundingClientRect();
                return {x: box.x, y: box.y, width: box.width, height: box.height, bottom: box.bottom};
            }));
            if (variant !== 'newspaper-mosaic') {
                assert(Math.abs(boxes[0].height - (3 * boxes[1].height + 48)) < 3, variant);
                assert(Math.abs(boxes[1].height - boxes[2].height) < 2);
            } else {
                assert(boxes[0].width > boxes[1].width * 1.9);
                assert(Math.abs(boxes[1].height - (2 * boxes[0].height + 24)) < 3);
                assert(Math.abs(boxes[2].width - boxes[0].width) < 2);
                assert(Math.abs(boxes[2].bottom - boxes[1].bottom) < 3);
                assert(Math.abs(boxes[3].y - (boxes[1].bottom + 24)) < 3);
                assert.equal(await page.locator('.g-newspaper-group:nth-of-type(2) .g-newspaper-image-top').count(), 1);
                const topCard = page.locator('.g-newspaper-image-top').first();
                const topImage = await topCard.locator('.g-card-image').boundingBox();
                const topText = await topCard.locator('.g-card-body').boundingBox();
                assert(topImage.y + topImage.height <= topText.y + 2);
                assert(Math.abs(topImage.width - (await topCard.boundingBox()).width) < 2);
                assert((await page.locator('.g-newspaper-image-right').count()) > 0);

            }
            for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
                const a = boxes[i], b = boxes[j];
                assert(!(a.x < b.x + b.width - 2 && b.x < a.x + a.width - 2 && a.y < b.bottom - 2 && b.y < a.bottom - 2));
            }
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            await page.setViewportSize({width: 390, height: 1000});
            await page.waitForTimeout(200);
            assert.equal(await page.locator('.g-newspaper[data-aligned]').count(), 0);
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        }
        assert.deepEqual(errors, []);
        console.log('PASS: grouped/single height alignment, asymmetric wide/tall modules, no overlap, mobile reset and no JS errors.');
    } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
