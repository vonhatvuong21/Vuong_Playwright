import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,
   expect: {
        timeout: 20000
   },
  use: {
    baseURL: "https://www.saucedemo.com/v1",
    headless: false,
    screenshot: "only-on-failure",              
    video: "retain-on-failure",                 
  },
    reporter:'html'
});