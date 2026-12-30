import {test, expect} from '../../fixtures/base';
import PageManager from '../../POM/pageManager';

test.describe('all products', () => {
    test('Test Case #8: Verify All Products and product detail page', async ({page}) => {
        const pageManager = new PageManager(page);

        await test.step('Step 2: Navigate to url', async () => {
            await page.goto('/');
        });
        await test.step('Step 3: Verify that home page is visible successfully', async () => {
            await expect(page).toHaveTitle('Automation Exercise');
        });
        await test.step('Step 4: Click on "Products" button', async () => {
            await pageManager.productsPage.clickProductsButton();
            await expect(page).toHaveTitle('Automation Exercise - All Products');
        });
        await test.step('Step 5: Verify user is navigated to ALL PRODUCTS page successfully', async () => {
            await expect(pageManager.productsPage.allProductsHeader).toBeVisible();
            await expect(pageManager.productsPage.allProductsHeader).toHaveText('All Products');
        });

        await test.step('Step 6: Product list is visible', async () => {
            await expect(pageManager.productsPage.allProducts).toBeVisible();
        });

        await test.step('Step 7: Click on "View Product" of first product', async () => {
            await pageManager.productsPage.clickViewProductButton(1);
        });

        await test.step('Step 8: User is landed to product detail page', async () => {
            await expect(page).toHaveTitle('Automation Exercise - Product Details');
        });

        await test.step('Step 9: Verify that detail is visible: product name, category, price, availability, condition, brand', async () => {
            await pageManager.productsPage.verifyProductDetails();
        });
    });
});
