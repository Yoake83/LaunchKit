export type SectionType = 'hero' | 'features' | 'text' | 'image' | 'button'

export type Align = 'left' | 'center' | 'right'

export interface SectionStyle {
  fontSize: number
  fontWeight: number
  color: string
  align: Align
  background: string
}

export interface Section {
  id: string
  type: SectionType
  title: string
  subtitle?: string
  style: SectionStyle
}

export interface Project {
  id: string
  name: string
  sections: Section[]
  createdAt: number
  updatedAt: number
}

export const TOOL_LABELS: Record<SectionType, string> = {
  hero: 'Hero',
  text: 'Text',
  image: 'Image',
  features: 'Features',
  button: 'Button',
}
