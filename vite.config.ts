import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'

// Note: NÃO importar `vite-plugin-vue-devtools` no topo — será importado dinamicamente.

export default defineConfig(async ({ command }) => {
  const plugins: any[] = [vue(), vueJsx(), tailwindcss()]

  // Somente ao rodar o servidor de dev (pnpm dev / npm run dev)
  if (command === 'serve') {
    // Shim de localStorage para ambiente Node antes de importar o plugin
    if (typeof (globalThis as any).localStorage === 'undefined') {
      ;(globalThis as any).localStorage = {
        getItem: (_: string) => null,
        setItem: (_: string, __: string) => {},
        removeItem: (_: string) => {},
        clear: () => {},
        key: (_: number) => null,
        length: 0,
      }
    }

    try {
      const mod = await import('vite-plugin-vue-devtools')
      const vueDevTools = mod.default ?? mod
      plugins.push(vueDevTools())
    } catch (e) {
      console.warn('vite-plugin-vue-devtools não pôde ser carregado:', e)
    }
  }

  return {
    plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
