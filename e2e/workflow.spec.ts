import { expect, test } from "@playwright/test";
import { signIn } from "./helpers";

test.describe("workflow page", () => {
  test("an employee opens Workflow from the menu and sees the whole path to completion", async ({ page }) => {
    await signIn(page, "employee");
    await page.getByRole("navigation", { name: "Main menu" }).getByRole("link", { name: "Workflow" }).click();
    await expect(page).toHaveURL(/\/workflow$/);
    await expect(page.getByRole("heading", { name: "Workflow", level: 1 })).toBeVisible();

    // The main path, in order.
    const stages = page.locator("ol > li h3");
    await expect(stages).toHaveText(["File the request", "Manager approval", "In the IT queue", "IT works on it", "Completed"]);

    // The ways off it, who does what, and the SLA clock.
    await expect(page.getByRole("heading", { name: "Ways off the main path" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Who does what" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The SLA clock" })).toBeVisible();

    // The table of status changes comes from the rules: the manager approves, the requester cancels.
    const table = page.getByRole("table");
    await expect(table.getByRole("row", { name: /Waiting for IT.*Manager.*Approve/ }).first()).toBeVisible();
    await expect(table.getByRole("row", { name: /Cancelled.*Requester.*Cancel the request/ }).first()).toBeVisible();
  });

  test("a stage's count opens the request list filtered to that status", async ({ page }) => {
    await signIn(page, "admin");
    await page.goto("/workflow");
    await page.locator('a[href="/requests?status=IN_PROGRESS"]').first().click();
    await expect(page).toHaveURL(/\/requests\?status=IN_PROGRESS/);
    await expect(page.locator("select#status")).toHaveValue("IN_PROGRESS");
  });
});
