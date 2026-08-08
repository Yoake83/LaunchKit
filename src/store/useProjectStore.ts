import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Project, Section, SectionType, SectionStyle } from '../types'

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

function baseStyle(overrides: Partial<SectionStyle> = {}): SectionStyle {
  return {
    fontSize: 16,
    fontWeight: 400,
    color: '#12131A',
    align: 'center',
    background: '#FFFFFF',
    ...overrides,
  }
}

export function makeSection(type: SectionType): Section {
  const id = uid()
  switch (type) {
    case 'hero':
      return {
        id,
        type,
        title: 'Build faster.',
        subtitle: 'A headline that gets straight to the point.',
        style: baseStyle({ fontSize: 40, fontWeight: 700 }),
      }
    case 'features':
      return {
        id,
        type,
        title: 'Features',
        subtitle: 'Three things worth knowing about your product.',
        style: baseStyle({ fontSize: 22, fontWeight: 600 }),
      }
    case 'text':
      return {
        id,
        type,
        title: 'Add your text here. Double-click to edit it directly on the canvas.',
        style: baseStyle({ fontSize: 16, fontWeight: 400, align: 'left' }),
      }
    case 'image':
      return {
        id,
        type,
        title: 'Image placeholder',
        style: baseStyle({ background: '#E3E5EA', color: '#9497A3' }),
      }
    case 'button':
      return {
        id,
        type,
        title: 'Get Started',
        style: baseStyle({ fontSize: 14, fontWeight: 600, background: '#5B5FEF', color: '#FFFFFF' }),
      }
  }
}

interface ProjectState {
  projects: Record<string, Project>
  createProject: (name: string) => string
  createProjectFromTemplate: (name: string, sections: Section[]) => string
  renameProject: (projectId: string, name: string) => void
  deleteProject: (projectId: string) => void
  addSection: (projectId: string, type: SectionType) => string
  updateSectionContent: (projectId: string, sectionId: string, patch: Partial<Pick<Section, 'title' | 'subtitle'>>) => void
  updateSectionStyle: (projectId: string, sectionId: string, patch: Partial<SectionStyle>) => void
  removeSection: (projectId: string, sectionId: string) => void
  duplicateSection: (projectId: string, sectionId: string) => void
  reorderSections: (projectId: string, orderedIds: string[]) => void
}

function touch(project: Project): Project {
  return { ...project, updatedAt: Date.now() }
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      projects: {},

      createProject: (name) => {
        const id = uid()
        const project: Project = {
          id,
          name: name.trim() || 'Untitled project',
          sections: [makeSection('hero')],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }
        set((s) => ({ projects: { ...s.projects, [id]: project } }))
        return id
      },

      createProjectFromTemplate: (name, sections) => {
        const id = uid()
        const project: Project = {
          id,
          name: name.trim() || 'Untitled project',
          // Fresh ids so duplicating a template twice never collides.
          sections: sections.map((sec) => ({ ...sec, id: uid() })),
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }
        set((s) => ({ projects: { ...s.projects, [id]: project } }))
        return id
      },

      renameProject: (projectId, name) =>
        set((s) => {
          const project = s.projects[projectId]
          if (!project) return s
          return { projects: { ...s.projects, [projectId]: touch({ ...project, name }) } }
        }),

      deleteProject: (projectId) =>
        set((s) => {
          const next = { ...s.projects }
          delete next[projectId]
          return { projects: next }
        }),

      addSection: (projectId, type) => {
        const section = makeSection(type)
        set((s) => {
          const project = s.projects[projectId]
          if (!project) return s
          return {
            projects: {
              ...s.projects,
              [projectId]: touch({ ...project, sections: [...project.sections, section] }),
            },
          }
        })
        return section.id
      },

      updateSectionContent: (projectId, sectionId, patch) =>
        set((s) => {
          const project = s.projects[projectId]
          if (!project) return s
          const sections = project.sections.map((sec) =>
            sec.id === sectionId ? { ...sec, ...patch } : sec
          )
          return { projects: { ...s.projects, [projectId]: touch({ ...project, sections }) } }
        }),

      updateSectionStyle: (projectId, sectionId, patch) =>
        set((s) => {
          const project = s.projects[projectId]
          if (!project) return s
          const sections = project.sections.map((sec) =>
            sec.id === sectionId ? { ...sec, style: { ...sec.style, ...patch } } : sec
          )
          return { projects: { ...s.projects, [projectId]: touch({ ...project, sections }) } }
        }),

      removeSection: (projectId, sectionId) =>
        set((s) => {
          const project = s.projects[projectId]
          if (!project) return s
          const sections = project.sections.filter((sec) => sec.id !== sectionId)
          return { projects: { ...s.projects, [projectId]: touch({ ...project, sections }) } }
        }),

      duplicateSection: (projectId, sectionId) =>
        set((s) => {
          const project = s.projects[projectId]
          if (!project) return s
          const idx = project.sections.findIndex((sec) => sec.id === sectionId)
          if (idx === -1) return s
          const copy: Section = { ...project.sections[idx], id: uid() }
          const sections = [...project.sections]
          sections.splice(idx + 1, 0, copy)
          return { projects: { ...s.projects, [projectId]: touch({ ...project, sections }) } }
        }),

      reorderSections: (projectId, orderedIds) =>
        set((s) => {
          const project = s.projects[projectId]
          if (!project) return s
          const byId = Object.fromEntries(project.sections.map((sec) => [sec.id, sec]))
          const sections = orderedIds.map((id) => byId[id]).filter(Boolean)
          return { projects: { ...s.projects, [projectId]: touch({ ...project, sections }) } }
        }),
    }),
    { name: 'launchkit-projects' }
  )
)
