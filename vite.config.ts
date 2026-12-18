import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8')) as {
  version: string;
};
// Der Build-Stempel belegt, welcher Commit live ist. Die Cloudflare-Workers-
// Builds-Integration setzt beim automatischen Deploy aus dem Git-Repository
// CF_GIT_COMMIT_SHA; lokale und CI-Builds nutzen BUILD_COMMIT bzw. GITHUB_SHA.
const shaSource = process.env.BUILD_COMMIT ?? process.env.CF_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA;
const buildCommit = shaSource && /^[a-f0-9]{40}$/.test(shaSource) ? shaSource : undefined;
if (process.env.BUILD_COMMIT && !buildCommit) {
  throw new Error('BUILD_COMMIT must be a 40-character Git SHA');
}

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
          `  <meta name="app-version" content="${version}" />\n${buildCommit ? `  <meta name="build-commit" content="${buildCommit}" />\n` : ''}</head>`,
        ),
    },
  ],
});
