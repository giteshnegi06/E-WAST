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
    // scroll sequentially
    for (let i = 0; i < 5; i++) {
        await page.evaluate(() => window.scrollBy(0, 500));
        await page.waitForTimeout(200);
    }
    const fs = require('fs');
    fs.writeFileSync('scroll_errors.json', JSON.stringify(errors, null, 2));
    console.log("Done");
  } catch(e) {
    console.log("Error:", e.message);
  }
  await browser.close();
})();
