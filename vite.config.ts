import { fileURLToPath, URL } from 'node:url'
import { execSync } from 'child_process'
import * as fs from 'fs'
import { loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'


// 获取当前分支和时间的辅助函数
function getBuildInfo() {
  const branch = process.env.GIT_BRANCH || getCurrentGitBranch()
  const time =
    new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString()
  return { branch, time }
}

function getCurrentGitBranch() {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', {
      encoding: 'utf-8',
    }).trim()
  } catch {
    try {
      const headContent = fs.readFileSync('.git/HEAD', 'utf-8').trim()
      if (headContent.startsWith('ref: refs/heads/')) {
        return headContent.replace('ref: refs/heads/', '')
      }
    } catch {
      // ignore
    }
    return 'unknown'
  }
}

// 自定义插件：在HTML中插入构建信息
function htmlInjectBuildInfo() {
  return {
    name: 'html-inject-build-info',
    transformIndexHtml(html: string) {
      const { branch, time } = getBuildInfo()
      const buildComment = `<!-- Build Branch: ${branch} | Build Time: ${time} -->`
      return `${buildComment}\n${html}`
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    base: '/',
    server: {
      port: 7789,
      host: '0.0.0.0',
      allowedHosts: true,
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL,
          changeOrigin: true,
        },
      },
    },
    plugins: [
      vue(),
      vueJsx(),
      tailwindcss(),
      Components({
        dts: 'types/auto/components.d.ts',
        resolvers: [AntDesignVueResolver({ importStyle: false })],
      }),
      AutoImport({
        dts: 'types/auto/auto-import.d.ts',
        imports: ['vue', 'vue-router', 'pinia'],
        resolvers: [AntDesignVueResolver()],
      }),
      htmlInjectBuildInfo(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        public: fileURLToPath(new URL('./public', import.meta.url)),
      },
    },
    build: {
      outDir: 'dist',
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
    },
  }
})
