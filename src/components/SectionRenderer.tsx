import type { Section } from '../types'

export default function SectionRenderer({ section }: { section: Section }) {
  const s = section.style

  switch (section.type) {
    case 'hero':
      return (
        <div style={{ padding: '56px 32px', textAlign: s.align, background: s.background }}>
          <h2 style={{ fontSize: s.fontSize, fontWeight: s.fontWeight, color: s.color, marginBottom: 12 }}>
            {section.title}
          </h2>
          {section.subtitle && (
            <p style={{ fontSize: 15, color: 'var(--ink-soft)', maxWidth: 440, margin: s.align === 'center' ? '0 auto' : 0 }}>
              {section.subtitle}
            </p>
          )}
        </div>
      )
    case 'features':
      return (
        <div style={{ padding: '32px', background: s.background, textAlign: s.align }}>
          <h3 style={{ fontSize: s.fontSize, fontWeight: s.fontWeight, color: s.color, marginBottom: 6 }}>
            {section.title}
          </h3>
          {section.subtitle && <p style={{ fontSize: 13, color: 'var(--ink-faint)', marginBottom: 18 }}>{section.subtitle}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ border: '1px solid var(--line)', borderRadius: 8, padding: '14px 12px', textAlign: 'left' }}>
                <div style={{ width: 16, height: 16, borderRadius: 5, background: 'var(--violet-dim)', marginBottom: 8 }} />
                <div style={{ height: 6, width: '70%', borderRadius: 3, background: 'var(--line)', marginBottom: 5 }} />
                <div style={{ height: 6, width: '45%', borderRadius: 3, background: 'var(--line)' }} />
              </div>
            ))}
          </div>
        </div>
      )
    case 'text':
      return (
        <div style={{ padding: '24px 32px', background: s.background, textAlign: s.align }}>
          <p style={{ fontSize: s.fontSize, fontWeight: s.fontWeight, color: s.color, lineHeight: 1.6 }}>
            {section.title}
          </p>
        </div>
      )
    case 'image':
      return (
        <div
          style={{
            padding: '48px 32px',
            background: s.background,
            textAlign: 'center',
            color: s.color,
            fontSize: 13,
            fontFamily: 'var(--font-mono)',
          }}
        >
          {section.title}
        </div>
      )
    case 'button':
      return (
        <div style={{ padding: '28px 32px', textAlign: s.align, background: '#fff' }}>
          <span
            style={{
              display: 'inline-block',
              padding: '12px 22px',
              borderRadius: 9,
              background: s.background,
              color: s.color,
              fontSize: s.fontSize,
              fontWeight: s.fontWeight,
            }}
          >
            {section.title}
          </span>
        </div>
      )
  }
}
