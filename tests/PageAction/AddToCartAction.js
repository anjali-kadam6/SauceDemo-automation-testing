import { AddtoCartObject } from "../PageObject/AddToCartObject.js";

export class AddtoCartAction extends AddtoCartObject {

    constructor(page, expect) {
        super(page, expect);
    }

    async clickonAddtoCart() {
        await this.addtocart.click();
    }

    async clickonshoppingcart() {
        await this.shoppingcart.click();
    }

    async clickOncheckout() {
        await this.checkout.click();
    }

    async enterfirstname(firstname) {
        await this.firstname.fill(firstname);
    }

    async enterlastname(lastname) {
        await this.lastname.fill(lastname);
    }

    async enterpostalcode(postalcode) {
        await this.postalcode.fill(postalcode);
    }

    async verifyCustomerDetails() {
        await this.expect(this.firstname).toHaveValue('Diksha');
        await this.expect(this.lastname).toHaveValue('Wadkar');
        await this.expect(this.postalcode).toHaveValue('411030');

        console.log("Customer details verified");
    }

    async clickContinueButton() {
        await this.continue.click();
    }

    async clickFinishButton() {
        await this.finish.click();
    }

    async getConfirmationMessage() {
        return await this.completed.innerText();
    }
}