import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8')) as {
  version: string;
};
// Der Build-Stempel belegt, welcher Commit live ist. Reihenfolge der Quellen:
// BUILD_COMMIT (lokaler und CI-Build), CF_GIT_COMMIT_SHA (Cloudflare Workers
// Builds), GITHUB_SHA (GitHub Actions), zuletzt der HEAD aus dem Checkout.
// Die letzte Quelle greift auch dann, wenn der Build-Container keine
// Umgebungsvariable mit dem Commit mitgibt.
function resolveBuildCommit(): string | undefined {
  const candidates = [
    process.env.BUILD_COMMIT,
    process.env.CF_GIT_COMMIT_SHA,
    process.env.GITHUB_SHA,
  ];
  for (const candidate of candidates) {
    if (candidate && /^[a-f0-9]{40}$/.test(candidate)) return candidate;
  }
  if (process.env.BUILD_COMMIT) {
    throw new Error('BUILD_COMMIT must be a 40-character Git SHA');
  }
  try {
    const head = execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^[a-f0-9]{40}$/.test(head) ? head : undefined;
  } catch {
    return undefined;
  }
}

const buildCommit = resolveBuildCommit();

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 500,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              // Formate-Katalog als eigener Chunk (#22)
              name: 'formats',
              test: /[\\/]src[\\/]data[\\/]formatsCatalog/,
            },
            // Katalog-Overlays je Locale als eigene Chunks (M5, #22)
            {
              name: 'catalog-en',
              test: /[\\/]src[\\/]data[\\/]locales[\\/]en[\\/]/,
            },
            {
              name: 'catalog-fr',
              test: /[\\/]src[\\/]data[\\/]locales[\\/]fr[\\/]/,
            },
            {
              name: 'catalog-es',
              test: /[\\/]src[\\/]data[\\/]locales[\\/]es[\\/]/,
            },
            {
              name: 'catalog-nl',
              test: /[\\/]src[\\/]data[\\/]locales[\\/]nl[\\/]/,
            },
            {
              // React-Kern als stabilen Vendor-Chunk abtrennen
              name: 'vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler|lucide-react)[\\/]/,
            },
          ],
        },
      },
    },
  },
  plugins: [
    react(),
    {
      name: 'app-version-meta',
      transformIndexHtml: (html) =>
        html.replace(
          '</head>',
          `  <meta name="app-version" content="${version}" />\n  <meta name="build-node" content="${process.versions.node}" />\n${buildCommit ? `  <meta name="build-commit" content="${buildCommit}" />\n` : ''}</head>`,
        ),
    },
  ],
});
