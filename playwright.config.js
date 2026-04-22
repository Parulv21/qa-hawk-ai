const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    use: {
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'on-first-retry'
    },
    reporter: [['html', { open: 'never' }]]
});