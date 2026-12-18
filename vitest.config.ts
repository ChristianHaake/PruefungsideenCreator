import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    // Viele parallele jsdom-Instanzen konkurrieren auf ausgelasteten Rechnern.
    maxWorkers: 2,
    testTimeout: 15000,
    exclude: [...configDefaults.exclude, 'tests/**'],
    environmentOptions: {
      jsdom: {
        url: 'http://localhost/',
      },
    },
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
});
