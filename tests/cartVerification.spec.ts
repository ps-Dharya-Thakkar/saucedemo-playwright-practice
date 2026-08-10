import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObject/LoginPage';
import { ProductsPage } from '../PageObject/ProductsPage';
import { CartPage } from '../PageObject/CartPage';
import { getStandardUser } from '../factories/userFactory';
import { PRODUCTS } from '../DataObject/products.data';

test.describe('Cart Page Shows Correct Items', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = getStandardUser();

    await loginPage.goto();
    await loginPage.login(user.username, user.password);
  });

  test('items added to cart are the same items shown on the cart page', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addToCart(PRODUCTS.BACKPACK.id);
    await productsPage.addToCart(PRODUCTS.BIKE_LIGHT.id);

    await productsPage.goToCart();

    const cartItemNames = await cartPage.getCartItemNames();

    // check both items we added are actually there
    expect(cartItemNames).toContain(PRODUCTS.BACKPACK.name);
    expect(cartItemNames).toContain(PRODUCTS.BIKE_LIGHT.name);

    // and that there are exactly 2, nothing extra
    const cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBe(2);
  });

  test('"Continue Shopping" from the cart goes back to the products page', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addToCart(PRODUCTS.FLEECE_JACKET.id);
    await productsPage.goToCart();
    await cartPage.continueShopping();

    await expect(productsPage.pageTitle).toHaveText('Products');
  });

});
