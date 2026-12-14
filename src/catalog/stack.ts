import pkg from '../../package.json'

/* What Detent is built for, read from package.json so it can't drift from what the site itself runs on. */
const deps: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies }
const major = (name: string) => deps[name]?.match(/\d+/)?.[0]

export const STACK: [string, string][] = [
  ['React', `${major('react')}`],
  ['Tailwind CSS', `v${major('tailwindcss')}`],
  ['Motion', `${major('motion')}`],
  ['TypeScript', `${major('typescript')}`],
  ['Installs with', 'shadcn CLI'],
  ['Tested on', `Next.js ${major('next')}`],
]

