const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { pixelMessages, translatePixel, normalizePixelText } = require('../src/i18n');

test('all English HTML copy has a translation or an explicit brand exemption', () => {
    const allowed = new Set(['PK', 'PIXEL KINGDOM', 'EN-US', 'PT-BR', 'ES', '4K', 'Windows', 'macOS', 'Chrome OS', 'Smart TV', 'Apple TV', 'Fire TV', 'PlayStation', 'Xbox', 'iPhone', 'Android', 'Herick Gomes']);
    const html = fs.readFileSync('index.html', 'utf8');
    const textNodes = html.split(/(<[^>]+>)/g).filter(part => !part.startsWith('<'))
        .map(part => normalizePixelText(part.replaceAll('&amp;', '&')))
        .filter(part => /[a-zA-Z]/.test(part));
    for (const value of textNodes) {
        assert.ok(Object.hasOwn(pixelMessages, value) || allowed.has(value), 'Missing translation: ' + value);
    }
    for (const [key, entry] of Object.entries(pixelMessages)) {
        assert.equal(entry.length, 2, key);
        assert.ok(entry.every(value => typeof value === 'string' && value.length > 0), key);
    }
});
test('translation preserves spaces and original English', () => {
    const original = '\n    Every story is\n    ';
    assert.equal(translatePixel('en-US', original), original);
    assert.equal(translatePixel('pt-BR', original), '\n    Cada história é\n    ');
    assert.equal(translatePixel('es', 'Choose Your Pass'), 'Elige tu pase');
    assert.equal(translatePixel('pt-BR', '$'), '$');
});
