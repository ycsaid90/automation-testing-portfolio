import {expect} from '@playwright/test';

export default class ProductsPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator("a[href='/products']");
        this.allProductsHeader = page.locator('h2.title.text-center');
        this.allProducts = page.locator('.features_items');
        this.productCards = this.allProducts.locator('.product-image-wrapper');
        this.productInformation = page.locator('.product-information');
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');
    }

    viewProductButton(productId) {
        return this.page.locator(`a[href='/product_details/${productId}']`);
    }

    async open() {
        await this.page.goto('/products');
    }

    async clickProductsButton() {
        await this.products.click();
    }

    async clickViewProductButton(productId = 1) {
        await this.viewProductButton(productId).click();
        await this.page.waitForURL(new RegExp(`/product_details/${productId}$`));
    }

    async verifyProductDetails() {
        const info = this.productInformation;
        await expect(info.locator('h2')).toBeVisible();
        await expect(info.getByText(/^Category:/)).toBeVisible();
        await expect(info.getByText(/^Rs\. \d+/)).toBeVisible();
        await expect(info.getByText('Availability:')).toBeVisible();
        await expect(info.getByText('Condition:')).toBeVisible();
        await expect(info.getByText('Brand:')).toBeVisible();
    }

    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        // The button is type="button" and only works once the page's JavaScript is attached:
        // retry the click until the browser actually navigates to the search results.
        await expect(async () => {
            await this.searchButton.click();
            await expect(this.page).toHaveURL(/[?&]search=/, {timeout: 2000});
        }).toPass({timeout: 15000});
        await expect(this.allProductsHeader).toHaveText('Searched Products');
    }
}
