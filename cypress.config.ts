import { defineConfig } from 'cypress';
export default defineConfig({
  e2e: {
    specPattern: 'tests/cypress/e2e/**/*.cy.ts',
    baseUrl: 'http://127.0.0.1:4173',
    supportFile: false,
  },
});
