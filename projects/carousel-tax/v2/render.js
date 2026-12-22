// node render.js panorama.html export  -> slide1..8.png (2160x2700 each) + panorama_preview.png
const {chromium} = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 8640, height: 1350}, deviceScaleFactor: 2});
  await p.goto('file://' + path.resolve(process.argv[2]));
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
  for (let i = 0; i < 8; i++) await p.screenshot({path: `${process.argv[3]}/slide${i + 1}.png`, clip: {x: i * 1080, y: 0, width: 1080, height: 1350}});
  await b.close();
})();
