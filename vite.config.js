import adapter from '@sveltejs/adapter-cloudflare'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { sveltekit } from '@sveltejs/kit/vite'
import unocss from '@unocss/vite'
import markdown from '@bluwy/rollup-plugin-markdown'
import { cloudflareRedirect } from 'vite-plugin-cloudflare-redirect'

export default defineConfig({
  plugins: [
    unocss({ inspector: false }),
    sveltekit({
      preprocess: [vitePreprocess()],
      adapter: adapter({
        routes: {
          include: ['/*'],
          exclude: [
            '<build>',
            // Static
            '/favicon.png',
            '/resume.pdf',
            '/avatar-1.jpg',
            '/avatar-2.jpg',
            // Prerendered
            '/blog',
            '/blog/*',
            '/notes',
            '/notes/*',
            '/projects',
            '/projects/*',
            '/talks',
            '/talks/*',
            '/uses',
            '/uses/*',
            // Redirects
            '/sponsor',
            '/sponsors',
            '/todo'
          ]
        }
      })
    }),
    markdown(),
    // SvelteKit forces it to be in the project root
    cloudflareRedirect({ redirectsFile: './_redirects' }),
    workaroundSvelteKitSafariBug()
  ]
})

/**
 * https://bugs.webkit.org/show_bug.cgi?id=242740
 * https://github.com/sveltejs/kit/issues/2889
 * https://github.com/unocss/unocss/issues/618
 * @returns {import('vite').Plugin}
 */
function workaroundSvelteKitSafariBug() {
  return {
    name: 'workaround-sveltekit-safari-bug',
    apply: 'serve',
    transform(code, id) {
      if (id.endsWith('+layout.svelte')) {
        return code.replace(
          `import 'virtual:uno.css'`,
          `import('virtual:uno.css')`
        )
      }
    }
  }
}
