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
 await page.locator('#tabtools').click();
 const backup=await page.evaluate(()=>localStorage.getItem('exam-lab-library-v27'));
 await page.locator('#importlibrary').click();
 await page.locator('#backupfile').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"exams":[]}')});
 await page.waitForFunction(()=>document.querySelector('#backupstatus').textContent.includes('読み込めません'));
 assert.ok(await page.locator('#backupconfirm').isDisabled());
 assert.equal(await page.evaluate(()=>localStorage.getItem('exam-lab-library-v27')),backup);
 await page.locator('#backupfile').setInputFiles({name:'valid.json',mimeType:'application/json',buffer:Buffer.from(backup)});
 await page.locator('#backupconfirm').click();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('exam-lab-library-v27')).exams.length===2);
 const restored=JSON.parse(await page.evaluate(()=>localStorage.getItem('exam-lab-library-v27')));
 assert.equal(restored.exams[0].id,JSON.parse(backup).exams[0].id);
 assert.notEqual(restored.exams[0].id,restored.exams[1].id);
 assert.deepEqual(restored.exams[0].cards,restored.exams[1].cards);
 await page.reload();
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('exam-lab-library-v27')).exams.length),2);
 assert.deepEqual(errors,[]);
 await ctx.close();
 console.log('PASS',viewport.width,viewport.height);
 }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
