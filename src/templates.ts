import { makeSection } from './store/useProjectStore'
import type { Section, SectionType, SectionStyle } from './types'

export interface Template {
  id: string
  name: string
  kind: string
  description: string
  from: string
  to: string
  sections: Section[]
}

function section(
  type: SectionType,
  overrides: Partial<Omit<Section, 'style'>> & { style?: Partial<SectionStyle> } = {}
): Section {
  const base = makeSection(type)
  return {
    ...base,
    ...overrides,
    style: { ...base.style, ...(overrides.style ?? {}) },
  }
}

export const TEMPLATES: Template[] = [
  {
    id: 'folio',
    name: 'Folio',
    kind: 'Portfolio',
    description: 'A single-page portfolio for showing recent work and getting a message from someone who liked it.',
    from: '#5B5FEF',
    to: '#8B8EF7',
    sections: [
      section('hero', {
        title: "Hi, I'm Ava. I design products.",
        subtitle: 'A portfolio of visual and product design work from the last two years.',
      }),
      section('features', { title: 'Selected work', subtitle: 'Three recent projects' }),
      section('text', {
        title: 'I work with early-stage startups to define product direction and ship polished interfaces fast — usually somewhere between the first sketch and the first hundred users.',
      }),
      section('button', { title: 'Get in touch' }),
    ],
  },
  {
    id: 'launch',
    name: 'Launch',
    kind: 'Product',
    description: 'A product landing page built to explain what you shipped and get someone to try it.',
    from: '#FF6452',
    to: '#FF9A7D',
    sections: [
      section('hero', {
        title: 'Ship your product page in a day.',
        subtitle: "LaunchKit, for makers who'd rather build the product than write the CSS.",
      }),
      section('image', { title: 'Product screenshot goes here' }),
      section('features', { title: 'Why teams switch', subtitle: 'Three reasons it sticks' }),
      section('button', { title: 'Start free trial', style: { background: '#FF6452', color: '#FFFFFF' } as Partial<Section['style']> }),
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    kind: 'Agency',
    description: 'An agency site built around the work itself — services, a short pitch, and a way to get in touch.',
    from: '#17B897',
    to: '#5FE0C4',
    sections: [
      section('hero', {
        title: 'A small studio for ambitious brands.',
        subtitle: 'Design, strategy, and build — end to end, with a team of five.',
      }),
      section('features', { title: 'What we do', subtitle: 'Three services, done well' }),
      section('image', { title: 'Recent project' }),
      section('button', { title: 'Book a call' }),
    ],
  },
  {
    id: 'field-notes',
    name: 'Field Notes',
    kind: 'Blog',
    description: 'A simple writing space — a title, an intro, and a couple of entries to start with.',
    from: '#12131A',
    to: '#4A4D59',
    sections: [
      section('hero', {
        title: 'Field Notes',
        subtitle: 'Writing on design, building, and slow mornings.',
        style: { align: 'left' },
      }),
      section('text', {
        title: 'Latest: a paragraph pulled from the most recent entry goes here, just long enough to make someone click through.',
      }),
      section('text', { title: 'Another note, another few hundred words on something worth writing down.' }),
      section('button', { title: 'Read the archive' }),
    ],
  },
]
