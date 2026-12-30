const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dependencies = process.env.NODE_DEPENDENCIES;
const {chromium} = require(dependencies ? path.join(dependencies, 'playwright') : 'playwright');

(async () => {
    const browser = await chromium.launch({
        executablePath: process.env.CHROMIUM_PATH || chromium.executablePath(),
        headless: true
    });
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
        for (const format of ['tall', 'square', 'rectangle', 'asymmetric']) {
            for (const width of [1440, 390]) {
                await page.setViewportSize({width, height: 1000});
                await page.goto('http://127.0.0.1:4173/newspaper-' + format + '/');
                await page.evaluate(() => document.fonts.ready);
                await page.waitForTimeout(250);
                assert.equal(await page.locator('.g-newspaper-group').count(), 3);
                assert.equal(await page.locator('.g-newspaper-group.g-newspaper-format-' + format).count(), 3);
                assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
                if (width === 1440) {
                    assert.equal(await page.locator('.g-newspaper[data-packed]').count(), 1);
                    const boxes = await page.locator('.g-newspaper-group').evaluateAll(elements =>
                        elements.map(element => {
                            const box = element.getBoundingClientRect();
                            return {x: box.x, y: box.y, bottom: box.bottom, width: box.width};
                        }));
                    if (format !== 'asymmetric') {
                        assert(boxes.every(box => box.width < 450));
                        assert(Math.abs(boxes[0].y - boxes[2].y) < 2);
                    }
                } else {
                    assert.equal(await page.locator('.g-newspaper[data-packed]').count(), 0);
                }
                if (format === 'square' && width === 1440) {
                    const ratio = await page.locator('.g-newspaper-group .g-card:not(.g-card-text)').first().evaluate(element => {
                        const box = element.getBoundingClientRect();
                        return box.height / box.width;
                    });
                    assert(ratio > .98 && ratio < 1.02);
                    await page.screenshot({path: '/private/tmp/glod-newspaper-square.png', fullPage: true});
                }

            }
        }
        assert.deepEqual(errors, []);
        console.log('PASS: all four formats in Newspaper, packed panel placement, mobile stacking and no overflow.');
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
