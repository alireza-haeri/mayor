import { spawnSync } from 'node:child_process'
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceIndexPath = path.join(rootDir, 'scripts', 'index.source.html')
const rootIndexPath = path.join(rootDir, 'index.html')
const distDir = path.join(rootDir, 'dist')

function restoreSourceIndex() {
  if (!existsSync(sourceIndexPath)) {
    throw new Error(`Source index template not found: ${sourceIndexPath}`)
  }
  copyFileSync(sourceIndexPath, rootIndexPath)
  console.log('Restored source index.html from scripts/index.source.html')
}

if (process.argv.includes('--restore-source')) {
  restoreSourceIndex()
  process.exit(0)
}

// ریشه ریپو در وضعیت دیپلوی‌شده، خروجی بیلد است؛ قبل از هر بیلد جدید،
// ورودی سورس Vite را از قالب نگه‌داری‌شده برمی‌گردانیم.
restoreSourceIndex()

const viteCommand = process.platform === 'win32' ? 'npx.cmd' : 'npx'
const buildResult = spawnSync(viteCommand, ['vite', 'build'], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: process.platform === 'win32',
})

if (buildResult.status !== 0) {
  process.exit(buildResult.status || 1)
}

const distIndexPath = path.join(distDir, 'index.html')
if (!existsSync(distIndexPath)) {
  throw new Error(`Build output not found: ${distIndexPath}`)
}

// پوشه assets ریشه فقط خروجی تولیدشده است و با هر دیپلوی جایگزین می‌شود.
const rootAssetsDir = path.join(rootDir, 'assets')
rmSync(rootAssetsDir, { recursive: true, force: true })
mkdirSync(rootAssetsDir, { recursive: true })

const distAssetsDir = path.join(distDir, 'assets')
if (existsSync(distAssetsDir)) {
  cpSync(distAssetsDir, rootAssetsDir, { recursive: true })
}

for (const entry of readdirSync(distDir)) {
  if (entry === 'assets') continue
  const sourcePath = path.join(distDir, entry)
  if (!statSync(sourcePath).isFile()) continue
  copyFileSync(sourcePath, path.join(rootDir, entry))
}

// GitHub Pages برای مسیرهای ناشناخته React Router همین فایل را برمی‌گرداند.
copyFileSync(path.join(rootDir, 'index.html'), path.join(rootDir, '404.html'))
writeFileSync(path.join(rootDir, '.nojekyll'), '')

console.log('GitHub Pages root deployment files are ready in the repository root.')
console.log('Commit the generated index.html, 404.html, assets/, robots.txt, .nojekyll and root public media files.')
