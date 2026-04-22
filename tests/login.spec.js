const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const testData = require('./loginData.json');

testData.forEach((data) => {

    test(`login test: ${data.name}`, async ({ page }) => {

        const login = new LoginPage(page);

        await login.open();
        await login.login(data.username, data.password);

        if (data.expected === 'success') {
            await expect(page).toHaveURL(/dashboard.html/);
        } else {
            await expect(login.message).toBeVisible();
        }
    });
});