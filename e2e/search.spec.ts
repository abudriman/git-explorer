import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});


test.describe('Search', () => {
  test('should allow searching for a user', async ({ page }) => {
    // Find the search input and button
    const searchInput = page.getByTestId('search-input');
    const searchButton = page.getByTestId('search-button');

    // Fill the input and click the button
    await searchInput.fill('arif');
    await searchButton.click();

    // Assert that the user card for "arif" is visible
    const arifUserCard = page.getByTestId('user-card').filter({
      has: page.getByTestId('user-login').and(page.getByText('arif', { exact: true }))
    });
    await expect(arifUserCard).toBeVisible();

    // Assert that repo cards are visible within that user card
    const repoCard = arifUserCard.getByTestId('repo-card').first();
    await expect(repoCard).toBeVisible();
  });
});
