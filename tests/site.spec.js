const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

const corePages = [
  "/",
  "/services/biopharma-qc/",
  "/services/microbiology/",
  "/services/methylation/",
  "/how-it-works.html",
  "/express-interest.html",
  "/privacy.html"
];

for (const url of corePages) {
  test(`${url} has no serious accessibility or overflow failures`, async ({ page }) => {
    await page.goto(url);
    await expect(page.locator("h1")).toHaveCount(1);
    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const serious = results.violations
      .filter((item) => ["serious", "critical"].includes(item.impact))
      .map((item) => ({
        id: item.id,
        targets: item.nodes.map((node) => node.target.join(" "))
      }));
    expect(serious).toEqual([]);
  });
}

test("mobile navigation is keyboard-operable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile-only behavior");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle menu" });
  await expect(toggle).toBeVisible();
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await toggle.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Biopharma QC", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("homepage prioritizes nanopore biopharma QC and attributes the initiative to Nucleome", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Sequence-level evidence for biopharma quality/ })).toBeVisible();
  await expect(page.getByText("A biopharma initiative of Nucleome Informatics", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Discuss a QC project" })).toHaveAttribute(
    "href",
    "https://www.nucleomeinfo.com/contact/"
  );
  await expect(page.getByRole("heading", { name: "Nanopore plasmid & mRNA QC" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Microbial sequencing" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Methylation & native modifications" })).toBeVisible();
});

test("QC page distinguishes brochure positioning from regulatory qualification", async ({ page }) => {
  await page.goto("/services/biopharma-qc/");
  await expect(page.getByRole("heading", { name: /Nanopore sequencing for plasmid and mRNA QC/ })).toBeVisible();
  await expect(page.getByText(/does not establish that a workflow is GMP-certified/)).toBeVisible();
  await page.getByText("Can this support a regulated workflow?").click();
  await expect(page.getByText(/Regulated-use suitability is not assumed/)).toBeVisible();
});

test("project enquiry directs users to Nucleome and warns against sending sensitive material", async ({ page }) => {
  await page.goto("/express-interest.html");
  await expect(page.getByRole("link", { name: /Open Nucleome's project enquiry form/ })).toHaveAttribute(
    "href",
    "https://www.nucleomeinfo.com/contact/"
  );
  await expect(page.getByText(/Do not send proprietary sequences, patient data/)).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);
});

test("shared navigation and footer retain the brand and Nucleome attribution", async ({ page }) => {
  await page.goto("/services/microbiology/");
  await expect(page.locator(".site-nav .nav-brand")).toContainText("Programmable Bio");
  await expect(page.getByRole("contentinfo")).toContainText("A biopharma initiative of Nucleome Informatics");
  await expect(page.getByRole("contentinfo").locator('a[href="mailto:info@nucleomeinfo.com"]').first()).toHaveAttribute(
    "href",
    "mailto:info@nucleomeinfo.com"
  );
});

test("legacy investor content redirects to the current homepage", async ({ page }) => {
  await page.goto("/investor-deck.html");
  await page.waitForURL("**/");
  await expect(page.getByRole("heading", { name: /Sequence-level evidence for biopharma quality/ })).toBeVisible();
});

test("captures current service page visual artifacts", async ({ page }, testInfo) => {
  for (const [name, url] of [
    ["home", "/"],
    ["biopharma-qc", "/services/biopharma-qc/"],
    ["microbiology", "/services/microbiology/"]
  ]) {
    await page.goto(url);
    const image = await page.screenshot({ fullPage: true });
    await testInfo.attach(`${testInfo.project.name}-${name}`, {
      body: image,
      contentType: "image/png"
    });
  }
});
