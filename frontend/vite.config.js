import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const apiProxy = process.env.VITE_API_PROXY || 'http://localhost:5000'
const __dirname = dirname(fileURLToPath(import.meta.url))

function resolveBuildMeta() {
  let sha = process.env.VITE_GIT_SHA || 'dev'
  const repoRoot = join(__dirname, '..')
  try {
    sha = execSync(
      `git -c safe.directory=${JSON.stringify(repoRoot)} rev-parse --short HEAD`,
      { encoding: 'utf8', cwd: repoRoot },
    ).trim()
  } catch {
    /* local dev without git */
  }
  const pkg = JSON.parse(readFileSync(join(__dirname, 'package.json'), 'utf8'))
  return {
    version: pkg.version,
    sha,
    builtAt: new Date().toISOString(),
  }
}

const buildMeta = resolveBuildMeta()

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_META__: JSON.stringify(buildMeta),
  },
  optimizeDeps: {
    exclude: ['@huggingface/transformers'],
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
    proxy: {
      '/api': { target: apiProxy, changeOrigin: true },
      '/health': { target: apiProxy, changeOrigin: true },
    },
  },
})
