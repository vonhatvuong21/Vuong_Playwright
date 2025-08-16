import { Page, expect } from "@playwright/test";

export class CartPage {
  readonly cartItems;
  constructor(private page: Page) {
    this.cartItems = page.locator(".cart_item");
  }


  async assertItemInCart(itemName: string) {
    await expect(this.page.locator(`.cart_item:has-text("${itemName}")`)).toBeVisible();
  }
}