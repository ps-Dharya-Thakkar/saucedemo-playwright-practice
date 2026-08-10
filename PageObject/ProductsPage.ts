import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  page: Page;
  pageTitle: Locator;
  cartIcon: Locator;
  cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  // productId example: "sauce-labs-backpack"
  // this matches the data-test attribute on the button, you can see it
  // by right clicking the "Add to cart" button -> Inspect
  async addToCart(productId: string) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  async removeFromCart(productId: string) {
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }

  async getCartCount(): Promise<number> {
    // the badge element does not exist at all when the cart is empty
    const badgeCount = await this.cartBadge.count();
    if (badgeCount === 0) {
      return 0;
    }
    const badgeText = await this.cartBadge.textContent();
    return Number(badgeText);
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}
