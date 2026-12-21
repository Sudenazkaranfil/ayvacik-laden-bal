import { defineConfig } from '@playwright/test';

/**
 * Yeni site: out/ (npm run build sonrası) → :4173
 * Eski site: legacy/ (Vite) → :4174, yalnızca eşdeğerlik testi için.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173', trace: 'off' },
  webServer: [
    { command: 'npx serve out -l 4173 --no-clipboard', port: 4173, reuseExistingServer: true },
    {
      command: 'npm --prefix legacy run build && npm --prefix legacy run preview',
      port: 4174,
      reuseExistingServer: true,
      timeout: 120_000,
    },
  ],
});
