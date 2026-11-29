// Captures genuine MYRAA React UI renders without API keys or microphone use.
// The /api/config request is mocked in the browser ONLY to display the interface.
// This is a UI walkthrough, not a demonstration of live Gemini audio or Windows control.
const {chromium}=require("playwright");
const fs=require("fs"),path=require("path");
const shots=path.resolve("docs/screenshots"),demo=path.resolve("docs/demo");
fs.mkdirSync(shots,{recursive:true});fs.mkdirSync(demo,{recursive:true});
async function run(){
  const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
  const viewport={width:1280,height:720}, url="http://127.0.0.1:4173";
  const first=await browser.newContext({viewport});
  const opening=await first.newPage();
  await opening.goto(url,{waitUntil:"domcontentloaded"});
  await opening.getByText("Welcome to MYRAA").waitFor({timeout:20000});
  await opening.screenshot({path:path.join(shots,"onboarding.png")});
  await first.close();
  const context=await browser.newContext({viewport,recordVideo:{dir:path.join(demo,"tmp"),size:viewport}});
  await context.route("**/api/config",r=>r.fulfill({status:200,contentType:"application/json",body:JSON.stringify({hasApiKey:true})}));
  await context.route("**/api/memories",r=>r.fulfill({status:200,contentType:"application/json",body:"[]"}));
  const page=await context.newPage();
  await page.goto(url,{waitUntil:"domcontentloaded"});
  await page.getByTitle("Myraa Configuration").waitFor({timeout:20000});
  await page.waitForTimeout(2000);
  await page.screenshot({path:path.join(shots,"home.png")});
  await page.waitForTimeout(1400);
  await page.getByTitle("Myraa Configuration").click();
  await page.waitForTimeout(1100);
  await page.screenshot({path:path.join(shots,"settings.png")});
  await page.waitForTimeout(1200);
  await page.getByTitle("Myraa Configuration").evaluate(el => el.click());
  await page.waitForTimeout(600);
  await page.getByTitle("Recollections Database").click();
  await page.waitForTimeout(1100);
  await page.screenshot({path:path.join(shots,"memory_core.png")});
  await page.waitForTimeout(1200);
  await page.getByTitle("Recollections Database").evaluate(el => el.click());
  await page.waitForTimeout(600);
  await page.getByTitle("Sway Themes and Info").click();
  await page.waitForTimeout(1000);
  await page.screenshot({path:path.join(shots,"topics.png")});
  await page.waitForTimeout(1400);
  const video=page.video(); await context.close();
  await video.saveAs(path.join(demo,"myraa-ui-demo.webm"));
  await browser.close();
  for(const name of ["onboarding.png","home.png","settings.png","memory_core.png","topics.png"])if(!fs.statSync(path.join(shots,name)).size)throw Error("Empty screenshot: "+name);
  console.log("UI screenshots and demo captured from the actual React application.");
}
run().catch(e=>{console.error(e);process.exit(1)});
