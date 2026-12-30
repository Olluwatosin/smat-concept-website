import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * Smoke + regression suite.
 *
 * Each block guards a defect found in the October 2026 audit, so a regression
 * fails the build rather than quietly shipping.
 */

const SERVICE_SLUGS = [
  "data-analysis", "ai-workspace", "web-development", "task-management",
  "smart-farming", "home-automation", "document-digitalization",
  "digital-training", "networking", "energy", "iot",
];

const ARTICLE_SLUGS = [
  "iot-agriculture-nigeria",
  "signs-you-need-task-management",
  "smart-home-budget-lagos",
  "document-digitalization-roi",
];

const ROUTES = [
  "/", "/services/", "/about/", "/portfolio/", "/portfolio/veriflow/",
  "/areas/ado-ekiti/",
  "/pricing/", "/contact/", "/faq/", "/blog/", "/testimonials/",
  "/goodwill/", "/privacy/", "/terms/",
  ...SERVICE_SLUGS.map((s) => `/services/${s}/`),
  ...ARTICLE_SLUGS.map((s) => `/blog/${s}/`),
];

/**
 * Errors that only occur outside Vercel. `@vercel/analytics` requests
 * /_vercel/insights/script.js, which the platform injects at the edge and a
 * local `next start` cannot serve. Nothing to fix in the app.
 */
const IGNORED_CONSOLE = [/_vercel\/insights/, /Failed to load resource.*404/];

const isRealError = (text: string) =>
  !IGNORED_CONSOLE.some((pattern) => pattern.test(text));

const jsonLd = (page: Page) =>
  page.$$eval('script[type="application/ld+json"]', (nodes) =>
    nodes.map((n) => JSON.parse(n.textContent || "{}"))
  );

const flatTypes = (blocks: unknown[]): string[] =>
  blocks
    .flatMap((b) => (Array.isArray(b) ? b : [b]))
    .map((b) => (b as { "@type"?: string })?.["@type"])
    .filter((t): t is string => typeof t === "string");

test.describe("every route renders", () => {
  for (const route of ROUTES) {
    test(`${route} returns 200 with no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error" && isRealError(m.text())) errors.push(m.text());
      });
      page.on("pageerror", (e) => errors.push(String(e)));

      const res = await page.goto(route);
      expect(res?.status(), `${route} status`).toBe(200);

      // Exactly one <h1> per page.
      await expect(page.locator("h1")).toHaveCount(1);

      // Landmark for the skip link — was missing on 18 of 23 pages.
      await expect(page.locator("main#main")).toHaveCount(1);

      expect(errors, `${route} console`).toEqual([]);
    });
  }
});

test("unknown URLs render the branded 404", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /moved, or never existed/i
  );
  // The default Next 404 has no navigation; ours must offer a way back.
  await expect(page.getByRole("link", { name: /back to home/i })).toBeVisible();
});

test.describe("canonical URLs match the trailing-slash config", () => {
  for (const route of ROUTES) {
    test(`${route} is self-canonical`, async ({ page }) => {
      await page.goto(route);
      const href = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      expect(href, `${route} canonical`).toBeTruthy();
      expect(
        new URL(href!).pathname,
        `${route} canonical must not redirect to itself`
      ).toBe(route);
    });
  }
});

test("sitemap lists only non-redirecting URLs", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const xml = await res.text();

  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.length).toBeGreaterThan(20);

  for (const loc of locs) {
    expect(new URL(loc).pathname, `${loc} must end in a slash`).toMatch(/\/$/);
  }

  // The orphaned IoT page must now be reachable from the site itself.
  expect(locs.some((l) => l.includes("/services/iot/"))).toBe(true);
});

test("blog article text is in the HTML, not only in a modal", async ({ request }) => {
  // The old build rendered article bodies only after a click, so Google saw
  // headlines and excerpts and nothing else.
  const res = await request.get("/blog/iot-agriculture-nigeria/");
  const html = await res.text();
  expect(html).toContain("management zone");
  expect(html.length).toBeGreaterThan(20_000);
});

test("articles carry BlogPosting structured data", async ({ page }) => {
  await page.goto("/blog/iot-agriculture-nigeria/");
  const types = flatTypes(await jsonLd(page));
  expect(types).toContain("BlogPosting");
  expect(types).toContain("BreadcrumbList");
});

test("the FAQ page emits FAQPage schema", async ({ page }) => {
  await page.goto("/faq/");
  const blocks = await jsonLd(page);
  const faq = blocks
    .flatMap((b) => (Array.isArray(b) ? b : [b]))
    .find((b) => (b as { "@type"?: string })?.["@type"] === "FAQPage") as
    | { mainEntity?: unknown[] }
    | undefined;

  expect(faq, "FAQPage block").toBeTruthy();
  expect(faq!.mainEntity!.length).toBeGreaterThanOrEqual(10);
});

test("the organisation is marked up as a LocalBusiness with an address", async ({ page }) => {
  await page.goto("/");
  const blocks = await jsonLd(page);
  const org = blocks
    .flatMap((b) => (Array.isArray(b) ? b : [b]))
    .find((b) => (b as { "@id"?: string })?.["@id"]?.endsWith("#organization")) as
    | { "@type"?: string; address?: { streetAddress?: string; addressLocality?: string } }
    | undefined;

  expect(org, "organization node").toBeTruthy();
  // Falls back to plain Organization when no address is configured.
  expect(org!["@type"]).toBe("LocalBusiness");
  expect(org!.address?.streetAddress).toBeTruthy();
  expect(org!.address?.addressLocality).toBeTruthy();
});

test("service pages emit Service schema", async ({ page }) => {
  await page.goto("/services/iot/");
  const types = flatTypes(await jsonLd(page));
  expect(types).toContain("Service");
  expect(types).toContain("BreadcrumbList");
});

test.describe("navigation", () => {
  test("header links are client-side, not full page loads", async ({ page }) => {
    test.skip(
      test.info().project.name === "mobile",
      "desktop header only; mobile navigates from the sheet"
    );
    await page.goto("/");

    const documents: string[] = [];
    page.on("request", (r) => {
      if (r.resourceType() === "document") documents.push(r.url());
    });

    await page.getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Portfolio" })
      .click();
    await page.waitForURL("**/portfolio/");

    // Previously this fired two document requests: /portfolio then /portfolio/.
    expect(documents, "navigation must not reload the document").toEqual([]);
  });

  test("the Services dropdown opens with the keyboard", async ({ page }) => {
    test.skip(
      test.info().project.name === "mobile",
      "desktop dropdown only; mobile uses the sheet"
    );
    await page.goto("/");

    const trigger = page.getByRole("button", { name: "Services" });
    await trigger.focus();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    // The old build was hover-only — Enter and Space did nothing at all.
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByRole("link", { name: /Data Analysis/ }).first()
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("the mobile menu button has an accessible name", async ({ page }) => {
    test.skip(test.info().project.name === "desktop", "mobile only");
    await page.goto("/");

    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();

    // All eleven divisions, including the formerly orphaned IoT page.
    for (const slug of SERVICE_SLUGS) {
      await expect(
        page.locator(`#mobile-menu a[href="/services/${slug}/"]`)
      ).toHaveCount(1);
    }
  });
});

test("every service is reachable from the site", async ({ page }) => {
  await page.goto("/services/");
  for (const slug of SERVICE_SLUGS) {
    await expect(
      page.locator(`a[href="/services/${slug}/"]`).first(),
      `${slug} must be linked from the hub`
    ).toBeAttached();
  }
});

test("the contact form reports errors inline, never via alert()", async ({ page }) => {
  let dialogFired = false;
  page.on("dialog", async (d) => {
    dialogFired = true;
    await d.dismiss();
  });

  // Fail the upstream request so the error path runs.
  await page.route("**/api.web3forms.com/**", (route) => route.abort());
  await page.goto("/contact/");

  // The form is a client component — wait for hydration before driving it,
  // otherwise the click lands on inert markup under parallel load.
  const submit = page.getByRole("button", { name: /send/i });
  await expect(submit).toBeEnabled();
  await page.waitForLoadState("networkidle");

  await page.getByLabel(/full name/i).fill("Test Runner");
  await page.getByLabel(/email address/i).fill("test@example.com");
  await page.getByLabel(/project details/i).fill("Automated test submission.");
  await submit.click();

  // Scope to the form's own alert: Next renders a route announcer that also
  // carries role="alert", which makes a bare role lookup ambiguous.
  const formError = page.locator("form").getByRole("alert");
  await expect(formError).toBeVisible({ timeout: 15_000 });
  await expect(formError).toContainText(/could not send/i);
  expect(dialogFired, "must not use a native alert()").toBe(false);
});

test.describe("accessibility", () => {
  for (const route of ROUTES) {
    test(`${route} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1200);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const summary = results.violations.map(
        (v) => `${v.id} (${v.nodes.length}): ${v.help}`
      );
      expect(summary, `${route} axe violations`).toEqual([]);
    });
  }
});

/* ── December 2026 audit ─────────────────────────────────────── */

test("enquiry links carry the visitor's choices into the form", async ({ page }) => {
  await page.goto("/pricing/");
  const card = page.getByRole("button", { name: /Business Efficiency/ });
  await expect(card).toHaveAttribute("aria-pressed", "false");
  // Hydration: retry until the click registers.
  await expect(async () => {
    await card.focus();
    await page.keyboard.press("Enter");
    await expect(card).toHaveAttribute("aria-pressed", "true", { timeout: 500 });
  }).toPass();
  await page.getByRole("link", { name: /personalised quote/i }).click();
  await expect(page.getByLabel(/project details/i)).toHaveValue(/Business Efficiency/);

});

test("the price estimate carries into the form", async ({ page }) => {
  await page.goto("/pricing/");
  const calculate = page.getByRole("button", { name: /calculate/i });
  // Enabled only once React has seen the selection, i.e. after hydration.
  await expect(async () => {
    await page.getByLabel(/^Service/).selectOption("");
    await page.getByLabel(/^Service/).selectOption("energy");
    await expect(calculate).toBeEnabled({ timeout: 500 });
  }).toPass();
  await page.getByLabel(/project scale/i).selectOption("medium");
  await calculate.click();
  await page.getByRole("link", { name: /exact quote/i }).click();
  await expect(page.getByLabel(/service interest/i)).toHaveValue("Energy Solutions");
  await expect(page.getByLabel(/project details/i)).toHaveValue(/medium/);
});

test("unknown enquiry parameters are ignored", async ({ page }) => {
  await page.goto("/contact/?interest=constructor,evil&service=nope&scale=toString");
  await page.waitForLoadState("networkidle");
  await expect(page.getByLabel(/project details/i)).toHaveValue("");
  await expect(page.getByLabel(/service interest/i)).toHaveValue("");
});

test("the contact form rejects blanks and sends trimmed values", async ({ page }) => {
  const sent: Record<string, unknown>[] = [];
  await page.route("**/api.web3forms.com/**", (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ json: { success: true } });
  });
  await page.goto("/contact/");
  await page.waitForLoadState("networkidle");

  await page.getByLabel(/full name/i).fill("   ");
  await page.getByLabel(/email address/i).fill("test@example.com");
  await page.getByLabel(/project details/i).fill("  ");
  await page.getByRole("button", { name: /send message/i }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText(/enter your name/i);
  expect(sent).toHaveLength(0);

  await page.getByLabel(/full name/i).fill(" Ada ");
  await page.getByLabel(/project details/i).fill(" CCTV for a shop ");
  await page.getByRole("button", { name: /send message/i }).click();
  await expect(page.getByRole("heading", { name: /message sent/i })).toBeVisible();
  expect(sent[0]).toMatchObject({ name: "Ada", message: "CCTV for a shop", botcheck: false });
});

test("no page scrolls sideways on a 320px phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const route of ["/", "/contact/", "/pricing/", "/testimonials/", "/portfolio/", "/about/"]) {
    await page.goto(route);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, `${route} scroll width`).toBeLessThanOrEqual(320);
  }
});

test("Tab stays inside the open mobile menu", async ({ page }) => {
  test.skip(test.info().project.name === "desktop", "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press(i % 7 === 6 ? "Shift+Tab" : "Tab");
    expect(
      await page.evaluate(() => !!document.activeElement?.closest("#mobile-menu, header"))
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("scroll-animated content is visible", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByText("Discovery Call")).toHaveCSS("opacity", "1");
    const hidden = await page.locator('main [style*="opacity:0"]').evaluateAll(
      (nodes) => nodes.filter((n) => getComputedStyle(n).opacity === "0").length
    );
    expect(hidden).toBe(0);
  });
});

test("only approved testimonials are published, with no self-awarded ratings", async ({ request }) => {
  for (const route of ["/", "/testimonials/"]) {
    const html = await (await request.get(route)).text();
    expect(html).toContain("TheRecord Consults");
    expect(html).not.toMatch(/Folat|Damzz|reviewRating/);
  }
});
