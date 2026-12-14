import { SITE } from '@/catalog/pro'
import { PRO_SETUP_MD, piecePrompt, planPrompt } from '@/catalog/prompts'
import { installCommand } from '@/catalog/site'
import type { Firsts } from './welcome-options'

export function firstInstalls(): Firsts {
  return {
    agent: {
      id: 'agent-dashboard',
      name: 'Agent dashboard',
      what: 'Paste it into your coding agent. It connects your key and adds the Agent dashboard: runs, failures and spend for the agents you ship.',
      command: installCommand('agent-dashboard', false),
      prompt: piecePrompt('agent-dashboard') ?? '',
      href: '/blocks/agent-dashboard',
    },
    saas: {
      id: 'template-detent',
      name: 'Detent template',
      what: 'Paste it into your coding agent. It connects your key and adds the Detent template, a whole app with sessions, a working thread and a composer.',
      command: 'npx shadcn add @detent-pro/template-detent',
      prompt: `Add Detent's Detent template to this project. Fetch ${SITE}/templates/detent.md and follow its install steps. It's a Detent Pro template: if the @detent-pro registry isn't set up here yet, do ${PRO_SETUP_MD} first.`,
      href: '/templates/detent',
    },
    agency: {
      id: 'plan-landing-page',
      name: 'landing page plan',
      what: 'Paste it into your coding agent. It connects your key and builds your client’s landing page from Detent blocks, section by section.',
      command: 'npx shadcn add @detent-pro/plan-landing-page',
      prompt: planPrompt('a landing page for my client', { id: 'landing-page', name: 'Landing page', noun: 'page' }),
      href: '/blocks',
    },
  }
}
