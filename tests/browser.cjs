const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
    const browser = await chromium.launch({ headless: true });
    try {
        const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto('http://127.0.0.1:5500/');
        const selector = page.locator('#realm-language');
        assert.equal(await selector.inputValue(), 'en-US');
        await selector.selectOption('pt-BR');
        assert.match(await page.locator('h1').innerText(), /Cada história é/);
        await page.locator('[data-tab-button="quests"]').click();
        assert.equal(await page.locator('[data-tab-button="quests"]').getAttribute('aria-selected'), 'true');
        assert.match(await page.locator('[data-tab-id="quests"]').innerText(), /A Última Chama/);
        const faq = page.locator('[data-faq-question]').first();
        await faq.click();
        assert.equal(await faq.getAttribute('aria-expanded'), 'true');
        await selector.selectOption('es');
        assert.match(await page.locator('[data-tab-id="quests"]').innerText(), /La Última Llama/);
        assert.equal(await faq.getAttribute('aria-expanded'), 'true');
        assert.match(await faq.innerText(), /¿Qué es Pixel Kingdom/);
        await page.reload();
        assert.equal(await selector.inputValue(), 'es');
        for (const width of [1440, 1024, 768, 390, 320]) {
            await page.setViewportSize({ width, height: 900 });
            for (const language of ['en-US', 'pt-BR', 'es']) {
                await selector.selectOption(language);
                assert.equal(await page.locator('html').getAttribute('lang'), language);
                const metrics = await page.evaluate(() => ({
                    scrollWidth: document.documentElement.scrollWidth,
                    clientWidth: document.documentElement.clientWidth,
                    headerWidth: document.querySelector('.header__container').scrollWidth,
                    headerClient: document.querySelector('.header__container').clientWidth
                }));
                assert.ok(metrics.scrollWidth <= metrics.clientWidth + 1, JSON.stringify({ width, language, metrics }));
                assert.ok(metrics.headerWidth <= metrics.headerClient + 1, JSON.stringify({ width, language, metrics }));
            }
        }
        await selector.selectOption('en-US');
        await page.locator('[data-footer-tab="legends"]').click();
        assert.equal(await page.locator('[data-tab-button="legends"]').getAttribute('aria-selected'), 'true');
        await page.locator('[data-tab-button="legends"]').focus();
        await page.keyboard.press('Home');
        assert.equal(await page.locator('[data-tab-button="featured"]').getAttribute('aria-selected'), 'true');
        const world = page.locator('[data-tab-id="featured"] [data-preview-world]').first();
        await world.click();
        assert.ok(await page.locator('#preview-dialog').isVisible());
        assert.equal(await page.locator('#preview-title').innerText(), 'Emerald Hollow');
        await page.keyboard.press('Escape');
        assert.ok(!(await page.locator('#preview-dialog').isVisible()));
        assert.equal(await world.evaluate(el => el === document.activeElement), true);
        for (const language of ['en-US', 'pt-BR', 'es']) {
            await selector.selectOption(language);
            const pass = page.locator('#pass-knight [data-preview-pass]');
            await pass.click();
            assert.ok(await page.locator('#preview-dialog').isVisible());
            assert.match(await page.locator('#preview-price').innerText(), /12\.99/);
            assert.match(await page.locator('.preview-dialog__note').innerText(), /fictional showcase|demonstração fictícia|demostración ficticia/);
            const fits = await page.locator('#preview-dialog').evaluate(el => el.scrollWidth <= el.clientWidth + 1);
            assert.ok(fits, 'Preview fits small viewport: ' + language);
            await page.locator('.preview-dialog__close').click();
            await page.locator('#preview-dialog').waitFor({ state: 'hidden' });
        }
        for (const href of await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')))) {
            assert.ok(await page.locator(href).count(), 'Missing anchor target: ' + href);
        }
        assert.deepEqual(errors, []);
        console.log('Pixel Kingdom language, tabs, FAQ, persistence and responsive checks passed.');
    } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
