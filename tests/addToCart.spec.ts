import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObject/LoginPage';
import { ProductsPage } from '../PageObject/ProductsPage';
import { getStandardUser } from '../factories/userFactory';
import { PRODUCTS } from '../DataObject/products.data';

test.describe('Add to Cart', () => {

  // this runs before every single test below, so each test
  // always starts fresh, already logged in
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = getStandardUser();

    await loginPage.goto();
    await loginPage.login(user.username, user.password);
  });

  test('adding one item shows 1 on the cart badge', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addToCart(PRODUCTS.BACKPACK.id);

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(1);
  });

  test('adding 3 different items shows 3 on the cart badge', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addToCart(PRODUCTS.BACKPACK.id);
    await productsPage.addToCart(PRODUCTS.BIKE_LIGHT.id);
    await productsPage.addToCart(PRODUCTS.ONESIE.id);

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(3);
  });

  test('removing an item brings the cart badge back down', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addToCart(PRODUCTS.BACKPACK.id);
    await productsPage.addToCart(PRODUCTS.BIKE_LIGHT.id);
    await productsPage.removeFromCart(PRODUCTS.BACKPACK.id);

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(1);
  });

  test('cart badge is not shown when nothing has been added', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(0);
  });

});
