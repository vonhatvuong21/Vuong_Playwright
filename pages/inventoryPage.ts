import { Page, expect } from "@playwright/test";

export class InventoryPage {
  readonly inventoryContainer;

  constructor(private page: Page) {
    this.inventoryContainer = page.locator(".inventory_list");
  }

  async assertPageLoaded() {
    await expect(this.inventoryContainer).toBeVisible();
  }

  async addToCart(itemName: string) {
     await this.page.locator(`.inventory_item:has-text("${itemName}") >> button`).click();
  }

  async openCart() {
    await this.page.locator(".shopping_cart_link").click();
  }
}