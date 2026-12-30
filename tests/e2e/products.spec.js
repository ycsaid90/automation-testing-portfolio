import {test, expect} from '../../fixtures/base';
import PageManager from '../../POM/pageManager';

test.describe('all products', () => {
    let pageManager;
    test.beforeEach(async ({page}) => {
        pageManager = new PageManager(page);
        console.log(`Running ${test.info().title}`);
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
    });

    test('Test Case #8: Verify All Products and product detail page', async ({page}) => {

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

    test('Test Case #9: Search product', async ({page}) => {
        await test.step('Step 6: Enter product name in search input and click search button', async () => {
            await pageManager.productsPage.searchProduct('Dress');
        });

        await test.step('Step 7: Verify "SEARCHED PRODUCTS" is visible', async () => {
            await expect(pageManager.productsPage.allProductsHeader).toBeVisible();
            await expect(pageManager.productsPage.allProductsHeader).toHaveText('Searched Products');
        });

        await test.step('Step 8: Verify all the products related to search are visible', async () => {
            const cards = pageManager.productsPage.productCards;
            await expect(cards.first()).toBeVisible();

            const total = await cards.count();
            console.log(`Products found for "Dress": ${total}`);
            expect(total).toBeGreaterThan(0);

            for (const card of await cards.all()) {
                await expect(card).toBeVisible();
                await expect(card.locator('.productinfo p')).not.toBeEmpty();
            }
        });
    });
});
