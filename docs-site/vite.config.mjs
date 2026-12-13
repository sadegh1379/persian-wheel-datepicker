import { URL, fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: page('./'),
  publicDir: page('../assets/'),
  build: {
    rolldownOptions: {
      output: { comments: { legal: true } },
      input: {
        demo: page('./index.html'),
        docs: page('./docs/index.html'),
        legacyFaHome: page('./fa/index.html'),
        docsFa: page('./fa/docs/index.html'),
      },
    },
  },
});
