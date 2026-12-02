import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e', fullyParallel: false, workers: 1, timeout: 30000,
  use: { baseURL: process.env.MANI_TEST_URL ?? 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  projects: [
    { name: 'celular', testIgnore:'**/compatibilidade.spec.ts', use: { ...devices['Pixel 7'], browserName: 'chromium' } },
    { name: 'desktop', testIgnore:'**/compatibilidade.spec.ts', use: { viewport: { width: 1440, height: 1000 }, browserName: 'chromium' } },
    { name:'firefox',testMatch:'**/compatibilidade.spec.ts',use:{browserName:'firefox',viewport:{width:1280,height:900}} },
    { name:'webkit',testMatch:'**/compatibilidade.spec.ts',use:{...devices['iPhone 13'],browserName:'webkit'} },
  ],
  webServer: process.env.MANI_TEST_URL ? undefined : { command: 'npm run preview', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI, timeout: 30000 },
});
