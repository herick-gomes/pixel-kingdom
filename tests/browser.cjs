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
        assert.deepEqual(errors, []);
        console.log('Pixel Kingdom language, tabs, FAQ, persistence and responsive checks passed.');
    } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
