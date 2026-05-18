const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const messages = [];

    page.on('console', msg => messages.push(`${msg.type()}: ${msg.text()}`));
    page.on('pageerror', error => messages.push(`pageerror: ${error.message}`));
    page.on('requestfailed', request => messages.push(`requestfailed: ${request.url()} ${request.failure()?.errorText}`));

    await page.goto('http://127.0.0.1:8000/index.html', { waitUntil: 'networkidle' });
    await page.waitForTimeout(6000);
    console.log(messages.join('\n'));
    await browser.close();
})();
