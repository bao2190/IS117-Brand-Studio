import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("negative: choosing no size explains the problem and keeps the bag empty", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.locator("#size-error")).toBeVisible();
  await expect(page.locator("#size-error")).not.toBeEmpty();
  await expect(page.locator("#bag-count")).toHaveText("0");
  await expect(page.locator("#add-confirmation")).toBeHidden();
});

test("positive: a shopper can choose sizes, add items, and empty the demo bag", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Empty demo bag", exact: true }),
  ).toBeHidden();
  await page.locator('input[name="size"][value="M"]').check();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await expect(page.locator("#bag-status")).toContainText("M");
  await expect(page.locator("#add-confirmation")).toBeVisible();
  await expect(page.locator("#add-confirmation")).toContainText(
    "Added: size M",
  );
  await page.locator('input[name="size"][value="L"]').check();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.locator("#bag-count")).toHaveText("2");
  await page
    .getByRole("button", { name: "Empty demo bag", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("0");
  await expect(
    page.getByRole("button", { name: "Empty demo bag", exact: true }),
  ).toBeHidden();
  await page.reload();
  await expect(page.locator("#bag-count")).toHaveText("0");
});

test("positive: choosing an occasion shows a styling idea and the next step", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#occasion-next")).toBeHidden();
  await page.locator('input[name="occasion"][value="party"]').check();
  await expect(page.locator("#occasion-tip-text")).toContainText("Party:");
  await expect(page.locator("#occasion-next")).toHaveText(
    "Ready for the party? Choose your size below.",
  );
  await expect(page.locator("#bag-count")).toHaveText("0");
});

test("keyboard: the skip link reaches main and the size controls work without a mouse", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  // Focus a native radio, then use its real keyboard behavior and the next control.
  await page.locator('input[name="size"][value="S"]').focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('input[name="size"][value="M"]')).toBeChecked();
  await page.keyboard.press("Tab");
  // "Decrease quantity" is disabled at 1, so focus skips to the number.
  await expect(page.getByLabel("Quantity", { exact: true })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Increase quantity" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Add to bag", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#bag-count")).toHaveText("1");
});

test("positive: quantity updates the bag count and total", async ({ page }) => {
  await page.goto("/");
  await page.locator('input[name="size"][value="L"]').check();
  await page.getByLabel("Quantity", { exact: true }).fill("2");
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.locator("#bag-count")).toHaveText("2");
  await expect(page.locator("#bag-total")).toHaveText("Total: $56");
  await expect(page.locator("#add-confirmation")).toContainText(
    "Added: size L × 2",
  );
});

for (const route of ["/", "/b.html"]) {
  test(`positive: − and + change the quantity within 1 to 10 (${route})`, async ({
    page,
  }) => {
    await page.goto(route);
    const quantity = page.getByLabel("Quantity", { exact: true });
    const plus = page.getByRole("button", { name: "Increase quantity" });
    const minus = page.getByRole("button", { name: "Decrease quantity" });
    await expect(quantity).toHaveValue("1");
    await expect(minus).toBeDisabled();
    await plus.click();
    await plus.click();
    await expect(quantity).toHaveValue("3");
    await minus.click();
    await expect(quantity).toHaveValue("2");
    await quantity.fill("10");
    await expect(plus).toBeDisabled();
    await page.locator('input[name="size"][value="M"]').check();
    await quantity.fill("2");
    await page.getByRole("button", { name: "Add to bag", exact: true }).click();
    await expect(page.locator("#bag-total")).toHaveText("Total: $56");
  });
}

for (const bad of ["0", "11", "1.5", ""]) {
  test(`negative: quantity "${bad}" explains the problem and keeps the bag empty`, async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator('input[name="size"][value="M"]').check();
    await page.getByLabel("Quantity", { exact: true }).fill(bad);
    await page.getByRole("button", { name: "Add to bag", exact: true }).click();
    await expect(page.locator("#quantity-error")).toBeVisible();
    await expect(page.locator("#bag-count")).toHaveText("0");
  });
}

test("negative: checkout rejects a badly formed email and saves nothing", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('input[name="size"][value="M"]').check();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await page.getByLabel("Name (made up)").fill("Test Shopper");
  await page.getByLabel("Email (made up)").fill("not-an-email");
  await page
    .getByRole("button", { name: "Place demo order", exact: true })
    .click();
  await expect(page.locator("#checkout-error")).toContainText("email");
  await expect(page.locator("#order-empty")).toBeVisible();
  expect(
    await page.evaluate(() => localStorage.getItem("forever-tee-orders")),
  ).toBeNull();
});

for (const [route, version] of [
  ["/", "A"],
  ["/b.html", "B"],
]) {
  test(`positive: a demo order keeps its reference and total after reloading (Version ${version})`, async ({
    page,
  }) => {
    await page.goto(route);
    await page.locator('input[name="size"][value="M"]').check();
    await page.getByRole("button", { name: "Add to bag", exact: true }).click();
    await page.locator('input[name="size"][value="L"]').check();
    await page.getByRole("button", { name: "Add to bag", exact: true }).click();
    await page.getByLabel("Name (made up)").fill("Test Shopper");
    await page.getByLabel("Email (made up)").fill("test@example.com");
    await page
      .getByRole("button", { name: "Place demo order", exact: true })
      .click();
    const confirmation = page.locator("#order-confirmation");
    await expect(confirmation).toContainText("Total $56");
    const reference = (await confirmation.textContent()).match(
      /FT-\d{8}-\d{4}/,
    )[0];
    const saved = await page.evaluate(() =>
      localStorage.getItem("forever-tee-orders"),
    );
    expect(saved).not.toContain("Test Shopper");
    expect(saved).not.toContain("test@example.com");
    await page.reload();
    const history = page.locator("#order-list");
    await expect(history).toContainText(reference);
    await expect(history).toContainText("Total $56");
    await expect(history).toContainText(`Version ${version}`);
  });
}

test("positive: Version B tailors the styling idea to the chosen size", async ({
  page,
}) => {
  await page.goto("/b.html");
  await page.locator('input[name="size"][value="L"]').check();
  await page.locator('input[name="occasion"][value="party"]').check();
  await expect(page.locator("#occasion-tip-text")).toContainText(
    "Size L, for the party:",
  );
  await expect(page.locator("#occasion-next")).toHaveText(
    "Add it to your bag.",
  );
  await expect(page.locator("#bag-count")).toHaveText("0");
});

for (const route of [
  "/",
  "/styleguide.html",
  "/research.html",
  "/plan.html",
  "/b.html",
  "/build.html",
  "/improve.html",
  "/studio.html",
]) {
  test(`page integrity and automated accessibility: ${route}`, async ({
    page,
  }) => {
    const failures = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("response", (response) => {
      if (
        response.url().startsWith("http://127.0.0.1:5174") &&
        response.status() >= 400
      ) {
        failures.push(`${response.status()} ${response.url()}`);
      }
    });
    await page.goto(route);
    await expect(page.getByRole("main")).toBeVisible();
    const brokenImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.src),
      );
    expect(brokenImages).toEqual([]);
    const links = await page
      .locator("a[href]")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );
    for (const href of links) {
      if (href.startsWith("#")) {
        expect(
          await page.locator(`[id="${href.slice(1)}"]`).count(),
          href,
        ).toBeGreaterThan(0);
      } else if (!/^(https?:|mailto:)/.test(href)) {
        const response = await page.request.get(new URL(href, page.url()).href);
        expect(response.ok(), href).toBeTruthy();
      }
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(failures).toEqual([]);
  });

  test(`narrow screen: readable page without horizontal overflow ${route}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
    await expect(page.getByRole("main")).toBeVisible();
  });
}
