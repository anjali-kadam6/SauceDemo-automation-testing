import { test, expect } from '@playwright/test';

import { LoginAction } from '../PageAction/LoginPageAction.js';

import { AddtoCartAction } from '../PageAction/AddToCartAction.js';

test.describe('SauceDemo End-to-End Purchase Tests', () => {

    test('Valid Login and Complete Purchase', async ({ page }) => {

        const loginActionRef = new LoginAction(page, expect);

        const productActionRef = new AddtoCartAction(page, expect);

        // Step 1: Login
        await loginActionRef.launchbrowserandgotourl(
            'https://www.saucedemo.com/'
        );

        await loginActionRef.enterUsername('standard_user');
        await loginActionRef.enterPassword('secret_sauce');
        await loginActionRef.clickOnLoginButton();

        // Step 2: Add Product to Cart
        await productActionRef.clickonAddtoCart();

        // Step 3: Open Shopping Cart
        await productActionRef.clickonshoppingcart();

        // Step 4: Checkout
        await productActionRef.clickOncheckout();

        // Step 5: Enter Customer Information
        await productActionRef.enterfirstname('Diksha');
        await productActionRef.enterlastname('Wadkar');
        await productActionRef.enterpostalcode('411030');

        // Step 6: Verify Customer Information
        await productActionRef.verifyCustomerDetails();

        // Step 7: Continue
        await productActionRef.clickContinueButton();

        // Step 8: Finish Order
        await productActionRef.clickFinishButton();

        // Step 9: Verify Order Confirmation
        const confirmationMessage =
            await productActionRef.getConfirmationMessage();

        expect(confirmationMessage).toBe(
            'Thank you for your order!'
        );

        console.log('Order placed successfully');

    });

});