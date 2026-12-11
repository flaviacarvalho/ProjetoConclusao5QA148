const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  reporter: [['list', { printSteps: true }]],
  use: {
    baseURL: 'https://www.saucelabs.com',
  },
});
