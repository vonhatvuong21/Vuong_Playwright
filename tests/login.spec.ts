import { test } from "../fixtures/myFixtures";

test.describe("Kiểm thử chức năng đăng nhập", () => {
  test("TC01_Login: Đăng nhập thành công với tài khoản hợp lệ", async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await inventoryPage.assertPageLoaded();
    await loginPage["page"].screenshot({ path: "evidence/Đăng nhập thành công với tài khoản hợp lệ.png" });
  });

  test("TC02_Login: Đăng nhập thất bại với mật khẩu sai", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("standard_user", "wrong_password");
    await loginPage.assertErrorContains("Username and password do not match");
    await loginPage["page"].screenshot({ path: "evidence/Đăng nhập thất bại với mật khẩu sai.png" });
  });

  test("TC03_Login: Đăng nhập thất bại với username trống", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("", "secret_sauce");
    await loginPage.assertErrorContains("Username is required");
    await loginPage["page"].screenshot({ path: "evidence/Đăng nhập thất bại với username trống.png" });
  });

  test("TC04_Login: Đăng nhập thất bại với password trống", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("standard_user", "");
    await loginPage.assertErrorContains("Password is required");
    await loginPage["page"].screenshot({ path: "evidence/Đăng nhập thất bại với password trống.png" });
  });

  test("TC05_Login: Đăng nhập thất bại với user locked_out_user", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("locked_out_user", "secret_sauce");
    await loginPage.assertErrorContains("Sorry, this user has been locked out.");
    await loginPage["page"].screenshot({ path: "evidence/Đăng nhập thất bại với user locked_out_user.png" });
  });

  test("TC06_Login: Đăng nhập thất bại với user sai", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("wrong_user", "secret_sauce");
    await loginPage.assertErrorContains("Username and password do not match");
    await loginPage["page"].screenshot({ path: "evidence/Đăng nhập thất bại với user sai.png" });
  });

  test("TC07_Login: Đăng nhập thất bại khi cả username và password trống", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("", "");
    await loginPage.assertErrorContains("Username is required");
    await loginPage["page"].screenshot({ path: "evidence/Đăng nhập thất bại khi cả username và password trống.png" });
  });
});