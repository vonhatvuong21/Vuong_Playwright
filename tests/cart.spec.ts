import { test, expect } from "../fixtures/myFixtures";

test.describe("Kiểm thử chức năng giỏ hàng", () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await inventoryPage.assertPageLoaded();
  });

  test("TC01_cart: Thêm 1 sản phẩm vào giỏ hàng", async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart("Sauce Labs Backpack");
    await inventoryPage.openCart();
    await cartPage.assertItemInCart("Sauce Labs Backpack");
    await inventoryPage["page"].screenshot({ path: "evidence/Thêm 1 sản phẩm vào giỏ hàng.png" });
  });

  test("TC02_cart: Thêm nhiều sản phẩm vào giỏ hàng", async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart("Sauce Labs Backpack");
    await inventoryPage.addToCart("Sauce Labs Bike Light");
    await inventoryPage.openCart();
    await cartPage.assertItemInCart("Sauce Labs Backpack");
    await cartPage.assertItemInCart("Sauce Labs Bike Light");
    await inventoryPage["page"].screenshot({ path: "evidence/Thêm nhiều sản phẩm vào giỏ hàng.png" });
  });

  test("TC03_cart: Kiểm tra giỏ hàng rỗng khi chưa thêm sản phẩm", async ({ inventoryPage, cartPage }) => {
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(0);
    await inventoryPage["page"].screenshot({ path: "evidence/Giỏ hàng rỗng khi chưa thêm sản phẩm.png" });
  });
});