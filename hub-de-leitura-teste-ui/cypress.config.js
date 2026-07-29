const { defineConfig } = require("cypress");
const { allureCypress } = require("allure-cypress/reporter");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      allureCypress(on, config, {
        resultsDir: "allure-results",
      });
      return config;
    },
    // Usa a variável de ambiente do Docker ou cai no fallback para rodar local no Windows
    baseUrl: process.env.CYPRESS_BASE_URL || "http://localhost:3000/",
    projectId: "5rckft", 
    video: true
  },
});