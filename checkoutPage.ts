import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;

  constructor(private page: Page) {
    this.firstName = page.locator('[data-test="firstName"], #first-name');
    this.lastName = page.locator('[data-test="lastName"], #last-name');
    this.postalCode = page.locator('[data-test="postalCode"], #postal-code');
  }

  async fillInformation(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.page.click('[data-test="continue"]');
  }

  async getItemTotal() {
    const text = await this.page.locator('.summary_subtotal_label').innerText();
    return Number(text.replace('Item total: $', ''));
  }

  async getGrandTotal() {
    const text = await this.page.locator('.summary_total_label').innerText();
    return Number(text.replace('Total: $', ''));
  }

  async finish() {
    await this.page.click('[data-test="finish"]');
  }

  async assertComplete() {
    await expect(this.page.locator('.complete-header')).toHaveText('Thank you for your order!');
  }
}
