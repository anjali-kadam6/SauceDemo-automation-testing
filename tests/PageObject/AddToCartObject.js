import { BaseClass } from "../BaseLibrary/BaseClass.js";

export class AddtoCartObject extends BaseClass {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */

    constructor(page, expect) {
        super(page, expect);

        this.addtocart = this.page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");

        this.shoppingcart = this.page.locator("//a[@class='shopping_cart_link']");

        this.checkout = this.page.locator("//button[@id='checkout']");

        this.firstname = this.page.locator("//input[@id='first-name']");

        this.lastname = this.page.locator("//input[@id='last-name']");

        this.postalcode = this.page.locator("//input[@id='postal-code']");

        this.continue = this.page.locator("//input[@id='continue']");

        this.finish = this.page.locator("//button[@data-test='finish']");

        this.completed = this.page.locator("//h2[@class='complete-header']");
    }
}