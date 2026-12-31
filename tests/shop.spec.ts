import { test, expect } from "@playwright/test";
import { flavors, groups } from "../src/model";
test.beforeEach(async ({ page: p }) => {
  await p.goto("/");
});
test("every scoop, theme, filter and product sheet", async ({ page: p }) => {
  const colors = new Set();
  for (const f of flavors) {
    await expect(p.locator(".feature h3")).toHaveText(f.name);
    await expect(p.locator(".spot")).toHaveCSS(
      "background-color",
      "rgb(" +
        f.color
          .slice(1)
          .match(/../g)!
          .map((v) => parseInt(v, 16))
          .join(", ") +
        ")",
    );
    colors.add(
      await p
        .locator(".spot")
        .evaluate((e) => getComputedStyle(e).backgroundColor),
    );
    await p.getByText("Flavor details").click();
    await expect(p.locator("dialog")).toContainText(f.ingredients);
    await p.keyboard.press("Escape");
    await p.getByLabel("Next flavor").click();
  }
  expect(colors.size).toBe(12);
  await p.keyboard.press("ArrowLeft");
  await expect(p.locator(".feature h3")).toHaveText(flavors[11].name);
  for (const g of groups) {
    await p
      .locator("#collection")
      .getByRole("button", { name: g, exact: true })
      .click();
    await expect(p.locator("article")).toHaveCount(
      flavors.filter((f) => f.tags.includes(g)).length,
    );
  }
  await p.locator("#collection").getByText("All", { exact: true }).click();
  await p.getByText("Ingredient", { exact: true }).click();
  await p.getByText("Pistachios", { exact: true }).click();
  await expect(p.locator("article")).toHaveCount(1);
});
for (const width of [375, 1440])
  test(
    "box builder, persistence, edit and checkout " + width,
    async ({ page: p }) => {
      await p.setViewportSize({ width, height: 850 });
      const box = p.locator("#box"),
        slots = p.locator(".slot"),
        pick = p.locator(".choices .between button:last-child");
      for (const n of [8, 6, 4]) {
        await box.getByText(n + " pints ·", { exact: false }).click();
        await expect(slots).toHaveCount(n);
      }
      for (let i of [0, 1, 2, 2]) await pick.nth(i).click();
      await slots.first().click();
      await slots.nth(1).click();
      await expect(slots.first()).toHaveAccessibleName(/Pistachio/);
      await slots.last().click();
      await box.getByText("Remove pint").click();
      await expect(box.getByText(/Add box/)).toBeDisabled();
      await pick.nth(3).click();
      await box.getByText(/Add box/).click();
      await p.getByLabel("Increase quantity").click();
      await p.reload();
      await p.locator(".bag").click();
      await expect(p.locator("dialog")).toContainText("$88");
      await p.getByText("Edit box").click();
      await slots.first().click();
      await pick.nth(5).click();
      await box.getByText(/Save changes/).click();
      await expect(p.locator("dialog")).toContainText("Main Squeeze");
      await p.getByLabel("Decrease quantity").click();
      await p.keyboard.press("Escape");
      await p.getByLabel("Add Strawberry Fever").click();
      await p.getByText("Checkout", { exact: true }).click();
      await expect(p.locator("dialog")).toContainText("$62");
      await p.getByText("Pickup", { exact: true }).click();
      await p.locator(".pickup").last().click();
      await p.getByText("Place demo order").click();
      await expect(p.locator("dialog")).toContainText("$56");
      await expect(p.locator("dialog")).toContainText("Venice");
      await p.reload();
      await expect(p.locator(".bag")).toContainText("(0)");
    },
  );
test("quiz, exclusion, location selection", async ({ page: p }) => {
  const quiz = p.locator("#quiz");
  for (const name of [
    "Fruity",
    "Smooth",
    "Familiar",
    "Dairy-free",
    "Find my matches",
    "Add to box",
  ])
    await quiz.getByRole("button", { name, exact: true }).click();
  await expect(quiz.locator(".result")).toHaveCount(1);
  await expect(p.locator(".slot").first()).toHaveAccessibleName(/Mango/);
  await p.locator("#shops button").last().click();
  await expect(p.locator(".pair")).toContainText("Sundae Walk");
});
test("larger boxes, drag, resize confirmation, removal and delivery", async ({
  page: p,
}) => {
  const box = p.locator("#box"),
    slots = box.locator(".slot"),
    pick = box.locator(".choices .between button:last-child");
  await box.getByText("8 pints · $78").click();
  for (let i = 0; i < 8; i++) await pick.nth(i).click();
  await expect(box.getByText("Add box to bag · $78")).toBeEnabled();
  await slots.first().dragTo(slots.last());
  await expect(slots.last()).toHaveAccessibleName(/Strawberry/);
  await box.getByText("6 pints · $62").click();
  await box.getByText("Resize", { exact: true }).click();
  await expect(slots).toHaveCount(6);
  await box.getByText("Add box to bag · $62").click();
  await p.getByLabel("Remove item").click();
  await expect(p.locator("dialog")).toContainText("Nothing melting");
  await p.keyboard.press("Escape");
  await p.getByLabel("Add Midnight Snack").click();
  await p.getByText("Checkout", { exact: true }).click();
  await p.getByText("Place demo order").click();
  await expect(p.locator("dialog")).toContainText("$19");
});
test("responsive page and mobile navigation", async ({ page: p }) => {
  for (let width of [375, 430, 768, 1440, 1920]) {
    await p.setViewportSize({ width, height: 900 });
    await expect
      .poll(() => p.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
    if (width < 700) {
      await p.getByLabel("Menu", { exact: true }).click();
      await p.locator("nav").getByText("Build a Box").click();
      await expect(p).toHaveURL(/#box$/);
    }
  }
});

test("high-density flavor art, map labels, circular lids and compact footer", async ({
  browser,
}) => {
  const page = await browser.newPage({
    deviceScaleFactor: 2,
    viewport: { width: 1920, height: 1080 },
    reducedMotion: "reduce",
  });
  await page.goto("/");
  await page.locator("#flavors").scrollIntoViewIfNeeded();
  for (const f of flavors) {
    await expect(page.locator(".feature h3")).toHaveText(f.name);
    const image = page.locator(".still img").first();
    await image.evaluate((e: HTMLImageElement) => e.decode());
    expect(
      await image.evaluate((e: HTMLImageElement) => e.currentSrc),
    ).toContain("-1254.webp");
    await page.getByLabel("Next flavor").click();
  }
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 850 });
    await page.getByLabel("Add Strawberry Fever").click();
    const lid = await page.locator(".line .paper").boundingBox();
    expect(Math.abs(lid!.width - lid!.height)).toBeLessThan(1);
    await page.keyboard.press("Escape");
    for (const [index, label] of [
      "Reservoir",
      "Figueroa St",
      "Pacific Ocean",
    ].entries()) {
      await page.locator("#shops button").nth(index).click();
      await expect(page.locator(".neighborhood")).toContainText(label);
    }
    expect(
      (await page.locator(".farewell svg").boundingBox())!.width,
    ).toBeLessThan(125);
  }
  await page.close();
});
