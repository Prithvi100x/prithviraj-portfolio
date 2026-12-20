import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const url = process.env.PORTFOLIO_URL || "http://localhost:3000";
const browser = await chromium.launch();
const errors = [];
try {
  mkdirSync("reports", { recursive: true });
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (["warning", "error"].includes(e.type())) errors.push(e.text());
  });
  await page.goto(url);
  await page.keyboard.press("Space");
  await page.evaluate(() => document.fonts.ready);
  for (const colorScheme of ["dark", "light"]) {
    await page.emulateMedia({ colorScheme });
    for (const width of [360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
      await page.waitForTimeout(750);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow " + width,
      );
      await page.screenshot({
        path: "reports/" + colorScheme + width + ".png",
      });
    }
  }
  const scan = page.getByRole("button", { name: "Toggle portrait mesh" });
  await scan.hover();
  assert.equal(await scan.getAttribute("data-scan"), "true");
  await scan.click();
  await page.mouse.move(0, 0);
  assert.equal(await scan.getAttribute("aria-pressed"), "true");
  await scan.press("Escape");
  assert.equal(await scan.getAttribute("data-scan"), "false");
  await scan.press("Enter");
  assert.equal(await scan.getAttribute("aria-pressed"), "true");
  await scan.press("Space");
  assert.equal(await scan.getAttribute("aria-pressed"), "false");
  await page.keyboard.press("r");
  await page.locator("dialog").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "hidden" });
  await page.keyboard.press("g");
  await page.locator(".inspect").waitFor();
  await page.keyboard.press("g");
  await page.keyboard.press("b");
  await page.locator(".drawer").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "hidden" });
  await page.keyboard.press("Control+k");
  await page.locator("[cmdk-input]").waitFor();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "hidden" });
  const count = await page.locator("canvas").count();
  assert(count <= 1);
  const session = await page.context().newCDPSession(page);
  for (let i = 0; i < 10; i++) {
    await page.locator(".feature .actionSet .btn").first().click();
    await page.locator(".study").waitFor();
    await page.locator(".caseRail a").first().click();
    await page.locator("#pablo").waitFor();
    await page.waitForTimeout(500);
    assert.equal(await page.locator("canvas").count(), count);
    await session.send("HeapProfiler.collectGarbage");
    console.log(i, await session.send("Memory.getDOMCounters"));
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("canvas").waitFor({ state: "detached" });
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
