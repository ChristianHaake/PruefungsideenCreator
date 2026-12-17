import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8')) as {
  version: string;
};
const buildCommit = process.env.BUILD_COMMIT || process.env.GITHUB_SHA;
if (buildCommit && !/^[a-f0-9]{40}$/.test(buildCommit)) {
  throw new Error('BUILD_COMMIT must be a 40-character Git SHA');
}

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 500,
    rolldownOptions: {
      output: {
        advancedChunks: {
          groups: [
            {
              // Formate-Katalog als eigener Chunk (#22)
              name: 'formats',
              test: /[\\/]src[\\/]data[\\/]formatsCatalog/,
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
