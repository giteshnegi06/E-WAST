const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => {
    errors.push(err.message);
  });
  try {
    await page.goto('http://localhost:3000');
    for (let i = 0; i < 3; i++) {
        await page.evaluate(() => window.scrollBy(0, window.innerHeight));
        await page.waitForTimeout(500);
    }
    console.log("ERRORS:", JSON.stringify(errors, null, 2));
  } catch (e) {
    console.log("EXEC ERROR", e.message);
  }
  await browser.close();
})();
