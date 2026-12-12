const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const root = process.env.EXAM_URL || 'http://127.0.0.1:8000/exam-lab/';
(async () => {
 const browser=await chromium.launch({headless:true});
 const failures=[];
 try {
 for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:768,height:650}]) {
 const ctx=await browser.newContext({viewport,deviceScaleFactor:1});
 const page=await ctx.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',d=>d.accept());
 await page.goto(root);
 await page.locator('#name').fill('Math');
 await page.locator('#paste').fill('Q: Calculate the value of x when 2x = 6.\nA: 3\nQ: Calculate the value of y when y + 5 = 12.\nA: 7');
 await page.locator('#build').click();
 await page.locator('#nextgo').waitFor({state:'visible'});
 fs.mkdirSync('exam-lab/test-output',{recursive:true});
 await page.screenshot({path:'exam-lab/test-output/home-'+viewport.width+'.png',fullPage:true});
 await page.locator('#nextgo').click();
 await page.locator('#answer').fill('3');
 await page.locator('#practicework summary').click();
 await page.locator('#workone').fill('2x=6; x=6/2');
 await page.locator('#pauseReview').click();
 await page.reload();
 await page.locator('#reviewstripresume').click();
 assert.equal(await page.locator('#answer').inputValue(),'3');
 assert.equal(await page.locator('#workone').inputValue(),'2x=6; x=6/2');
 await page.locator('#reveal').click();
 await page.screenshot({path:'exam-lab/test-output/review-'+viewport.width+'.png',fullPage:true});
 await page.locator('#again').click();
 await page.locator('#finish').click();
 await page.locator('#tabrecovery').click();
 assert.match(await page.locator('#recoverycount').innerText(),/1件の未完了/);
 await page.locator('#tablesson').click();
 await page.locator('#graphworkbench summary').click();
 await page.locator('#graphdraw').click();
 assert.equal(await page.locator('#graphoutput svg polyline').count(),1);
 await page.screenshot({path:'exam-lab/test-output/graph-'+viewport.width+'.png',fullPage:true});
 for (const tab of ['scope','focus','plan','tools','ai','road']) {
 await page.locator('#tab'+tab).click();
 assert.ok(await page.locator('#dash'+tab).isVisible(),tab);
 }
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,'horizontal overflow');
 assert.deepEqual(errors,[]);
 await ctx.close();
 console.log('PASS',viewport.width,viewport.height);
 }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
