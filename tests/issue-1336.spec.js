import { expect, test } from "@playwright/test"

test("Schedule-X view selector and date picker open dropdowns", async ({
  page,
}) => {
  await page.goto("/")

  const viewSelection = page.locator(".sx__view-selection").first()
  await expect(viewSelection).toBeVisible()
  await viewSelection.click()

  await expect
    .poll(async () => viewSelection.locator("ul, [role='listbox']").count())
    .toBeGreaterThan(0)

  const dateInputWrapper = page.locator(".sx__date-input-wrapper").first()
  await expect(dateInputWrapper).toBeVisible()
  await dateInputWrapper.click()

  await expect
    .poll(async () =>
      page.locator(".sx__date-picker-popup, .sx__date-picker, .sx__date-grid").count()
    )
    .toBeGreaterThan(0)
})
