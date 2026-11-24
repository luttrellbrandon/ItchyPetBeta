import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { pendingRoutes } from './src/lib/routes/pending.ts';

export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    prerender: {
      // A broken internal link fails the build, except links to routes that an
      // open ticket will build (src/lib/routes/pending.ts). That list must be
      // empty before launch (T-052), so the exception disappears then.
      handleHttpError: ({ status, path, referrer, message }) => {
        const pending = pendingRoutes.find((route) =>
          path.startsWith(route.prefix)
        );
        if (status === 404 && pending) {
          console.warn(
            `[routes] ${path} (linked from ${referrer}) waits on ${pending.ticket}`
          );
          return;
        }
        throw new Error(message);
      }
    }
  }
};
