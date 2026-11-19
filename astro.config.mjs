// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages =
  /** @type {{ process?: { env?: Record<string, string | undefined> } }} */ (globalThis).process?.env
    ?.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isGitHubPages
    ? 'https://lpmakerlabs.github.io'
    : 'https://lunariapilates.com.ar',
  base: isGitHubPages ? '/lunaria' : '/',
  output: 'static',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
