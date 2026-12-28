import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(1);
}

const ROUTES: [string, RegExp][] = [
  ["/home", /ready for today|Welcome back/i],
  ["/chapters", /Chapters/i],
  ["/chapter/welcome-to-terminal", /Welcome to the Terminal/i],
  ["/playground", /My Python/i],
  ["/practice", /Practice/i],
  ["/boss", /Guardians of Python/i],
  ["/boss/syntax-sentinel", /Syntax Sentinel/i],
  ["/study", /Remember everything/i],
  ["/skilltree", /Skill Tree/i],
  ["/profile", /Learner/i],
  ["/settings", /Settings/i],
];

test.describe("PyQuest app shell", () => {
  test("splash screen hands off to the home screen", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/");
    const splash = page.locator(".splash-screen");
    await expect(splash).toBeVisible();
    await splash.click();
    await expect(page).toHaveURL(/\/home$/);
    await expect(page.locator(".page h1").first()).toBeVisible();
    await expect(page.locator(".main-content")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("every main route renders its heading without overflow or errors", async ({
    page,
  }) => {
    const errors = trackErrors(page);
    for (const [route, heading] of ROUTES) {
      await page.goto(route);
      await expect(page.locator(".page h1").first(), route).toContainText(
        heading,
      );
      await expectNoHorizontalOverflow(page);
    }
    expect(errors).toEqual([]);
  });

  test("navigation links move between main sections", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/home");
    await expect(page.locator(".page h1").first()).toBeVisible();
    const isMobile = await page.locator(".bottom-nav").isVisible();
    const nav = isMobile
      ? page.locator(".bottom-nav")
      : page.locator(".sidebar-nav");
    const target = isMobile ? "Chapters" : "Practice";
    await nav
      .getByRole("link", { name: new RegExp(target, "i") })
      .first()
      .click();
    await expect(page).toHaveURL(isMobile ? /\/chapters$/ : /\/practice$/);
    expect(errors).toEqual([]);
  });

  test("chapter search, card navigation and tab switching work", async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.goto("/chapters");
    const cards = page.locator(".chapter-card");
    await expect(cards.first()).toBeVisible();
    const initialCount = await cards.count();
    expect(initialCount).toBeGreaterThan(20);

    await page.getByPlaceholder(/search chapters/i).fill("decorators");
    await expect.poll(async () => cards.count()).toBeGreaterThan(0);
    expect(await cards.count()).toBeLessThan(initialCount);

    await cards.first().click();
    await expect(page).toHaveURL(/\/chapter\//);
    await expect(page.locator(".tab-bar")).toBeVisible();

    await page.locator(".tab-btn").filter({ hasText: "Examples" }).click();
    await expect(page.locator(".example-card").first()).toBeVisible();
    await page.locator(".tab-btn").filter({ hasText: "Quiz" }).click();
    await expect(page.locator(".tab-bar")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    expect(errors).toEqual([]);
  });

  test("boss arena lists all five guardians", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/boss");
    await expect(page.locator(".boss-arena-card")).toHaveCount(5);
    await expect(page.locator(".boss-arena-card").first()).toContainText(
      "Syntax Sentinel",
    );
    expect(errors).toEqual([]);
  });
});

test.describe("My Python runtime", () => {
  test("runs the starter snippet in the offline Python runtime", async ({
    page,
  }) => {
    const errors = trackErrors(page);
    await page.goto("/playground");
    await expect(page.locator(".runtime-badge.runtime-ready")).toBeVisible({
      timeout: 60_000,
    });
    await page.getByRole("button", { name: "Run", exact: true }).click();
    const output = page.locator(".runner-output");
    await expect(output).toBeVisible({ timeout: 30_000 });
    await expect(output).toContainText("Hello, PyQuest!", { timeout: 30_000 });
    await expect(output).not.toHaveClass(/has-error/);
    await expectNoHorizontalOverflow(page);
    expect(errors).toEqual([]);
  });

  test("feeds stdin to input() and reports errors cleanly", async ({
    page,
  }) => {
    const errors = trackErrors(page);
    const snippet = {
      id: "snip-e2e",
      title: "Greeter",
      code: 'name = input("Your name: ")\nprint(f"Hello, {name}!")\n',
      stdin: "Ada",
      createdAt: 1,
      updatedAt: 1,
    };
    await page.addInitScript((s) => {
      localStorage.setItem(
        "pyquest.v2.state",
        JSON.stringify({
          version: 2,
          snippets: [s],
          activeSnippetId: s.id,
          history: [],
        }),
      );
    }, snippet);
    await page.goto("/playground");
    await expect(page.locator(".snippet-title-input")).toHaveValue("Greeter");
    await expect(page.locator(".runtime-badge.runtime-ready")).toBeVisible({
      timeout: 60_000,
    });
    await page.getByRole("button", { name: "Run", exact: true }).click();
    const output = page.locator(".runner-output");
    await expect(output).toContainText("Hello, Ada!", { timeout: 30_000 });
    await expect(output).toContainText("Your name:", { timeout: 10_000 });
    expect(errors).toEqual([]);
  });
});

test.describe("Offline PWA", () => {
  test("serves the app shell after going offline", async ({
    page,
    context,
  }) => {
    const errors = trackErrors(page);
    await page.goto("/home");
    await expect(page.locator("h1").first()).toBeVisible();

    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    // First load registers the worker; reload once so it controls the page.
    if (
      !(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
    ) {
      await page.reload();
    }
    await page.waitForFunction(() =>
      Boolean(navigator.serviceWorker.controller),
    );

    await context.setOffline(true);
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.locator(".page h1").first()).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Chapters/i }).first(),
    ).toBeVisible();
    await context.setOffline(false);
    expect(errors).toEqual([]);
  });
});
