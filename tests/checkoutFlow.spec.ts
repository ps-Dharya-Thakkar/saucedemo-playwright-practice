import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObject/LoginPage';
import { ProductsPage } from '../PageObject/ProductsPage';
import { CartPage } from '../PageObject/CartPage';
import { CheckoutPage } from '../PageObject/CheckoutPage';
import { getStandardUser } from '../factories/userFactory';
import { getValidCheckoutInfo, getRandomCheckoutInfo } from '../factories/checkoutDataFactory';
import { PRODUCTS } from '../DataObject/products.data';

test.describe('Checkout Flow', () => {

  test('completing checkout shows the thank you message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const user = getStandardUser();
    const checkoutInfo = getValidCheckoutInfo();

    // step 1: log in
    await loginPage.goto();
    await loginPage.login(user.username, user.password);

    // step 2: add an item and go to the cart
    await productsPage.addToCart(PRODUCTS.BACKPACK.id);
    await productsPage.goToCart();

    // step 3: go through checkout
    await cartPage.checkout();
    await checkoutPage.fillInfo(checkoutInfo);
    await checkoutPage.finishOrder();

    // step 4: check we landed on the thank you page
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('clicking "Back Home" after checkout goes back to the products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const user = getStandardUser();
    const checkoutInfo = getRandomCheckoutInfo();

    await loginPage.goto();
    await loginPage.login(user.username, user.password);

    await productsPage.addToCart(PRODUCTS.BIKE_LIGHT.id);
    await productsPage.goToCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(checkoutInfo);
    await checkoutPage.finishOrder();

    await checkoutPage.backToProducts();

    // we should be back on the products page now
    await expect(productsPage.pageTitle).toHaveText('Products');

    // cart should be empty again since the order was placed
    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(0);
  });

  test('checkout shows an error when last name is left empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const user = getStandardUser();

    await loginPage.goto();
    await loginPage.login(user.username, user.password);

    await productsPage.addToCart(PRODUCTS.ONESIE.id);
    await productsPage.goToCart();
    await cartPage.checkout();

    // fill first name and postal code only, skip last name on purpose
    await checkoutPage.firstNameInput.fill('Jane');
    await checkoutPage.postalCodeInput.fill('380001');
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

});
