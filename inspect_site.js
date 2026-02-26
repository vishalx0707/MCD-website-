const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://augen.pro/');
  
  const tech = await page.evaluate(() => {
    return {
      title: document.title,
      scripts: Array.from(document.querySelectorAll('script')).map(s => s.src),
      meta: Array.from(document.querySelectorAll('meta')).map(m => ({ name: m.name, content: m.content })),
      isReact: !!document.querySelector('[data-reactroot], #root, #__next'),
      isGSAp: !!window.gsap,
      isThree: !!window.THREE,
      isFramer: !!window.__framer_node_custom_proxy,
    };
  });

  console.log(JSON.stringify(tech, null, 2));
  await browser.close();
})();
