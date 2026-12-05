import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { codeToHtml } from 'shiki'
import { curved } from './registry'
import { FILES, locked, type SourceFile } from './source'

const highlight = (code: string, f: string) =>
  codeToHtml(code, {
    lang: f.endsWith('.ts') ? 'ts' : f.endsWith('.md') ? 'md' : f.endsWith('.svg') ? 'xml' : 'tsx',
    themes: { light: 'github-light', dark: 'github-dark-default' },
    defaultColor: false,
  })

export async function buildSource(id: string): Promise<SourceFile[]> {
  const gated = locked(id)
  return Promise.all(
    (FILES[id] ?? []).map(async (f) => {
      const name = f.split('/').pop()!
      const raw = await readFile(path.join(process.cwd(), 'src/lab', f), 'utf8').catch(() => null)
      if (raw === null) return { name, lines: 0, code: '', html: '', teaser: true }
      const code = curved(raw)
      const lines = code.split('\n').length
      if (!gated) return { name, lines, code, html: await highlight(code, f) }
      /* Pro source never leaves the build: the lock shows only each file's name and length */
      return { name, lines, code: '', html: '', teaser: true }
    }),
  )
}
