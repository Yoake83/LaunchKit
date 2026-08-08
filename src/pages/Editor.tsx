import { useMemo, useRef, useState, type PointerEvent, type WheelEvent, type ReactNode } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import {
  ArrowLeft,
  Frame,
  Type,
  ImageIcon,
  MousePointerClick,
  Layers,
  Monitor,
  Tablet,
  Smartphone,
  ZoomIn,
  ZoomOut,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from 'lucide-react'
import { useProjectStore } from '../store/useProjectStore'
import type { SectionType, Align } from '../types'
import SortableSection from '../components/SortableSection'
import './Editor.css'

const TOOLS: { type: SectionType; label: string; icon: ReactNode }[] = [
  { type: 'hero', label: 'Hero', icon: <Frame /> },
  { type: 'text', label: 'Text', icon: <Type /> },
  { type: 'image', label: 'Image', icon: <ImageIcon /> },
  { type: 'button', label: 'Button', icon: <MousePointerClick /> },
  { type: 'features', label: 'Features', icon: <Layers /> },
]

const DEVICE_WIDTHS: Record<'desktop' | 'tablet' | 'mobile', number> = {
  desktop: 720,
  tablet: 500,
  mobile: 340,
}

export default function Editor() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const project = useProjectStore((s) => (projectId ? s.projects[projectId] : undefined))
  const createProject = useProjectStore((s) => s.createProject)
  const renameProject = useProjectStore((s) => s.renameProject)
  const addSection = useProjectStore((s) => s.addSection)
  const updateSectionContent = useProjectStore((s) => s.updateSectionContent)
  const updateSectionStyle = useProjectStore((s) => s.updateSectionStyle)
  const removeSection = useProjectStore((s) => s.removeSection)
  const duplicateSection = useProjectStore((s) => s.duplicateSection)
  const reorderSections = useProjectStore((s) => s.reorderSections)

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const isPanning = useRef(false)
  const lastPointer = useRef({ x: 0, y: 0 })

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }))

  // If the projectId in the URL doesn't exist (e.g. a fresh scaffold link), create one.
  useMemo(() => {
    if (projectId && !project) {
      const id = createProject('Untitled project')
      navigate(`/editor/${id}`, { replace: true })
    }
  }, [projectId, project, createProject, navigate])

  if (!project) {
    return null
  }

  const selectedSection = project.sections.find((s) => s.id === selectedId) ?? null

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id || !project) return
    const ids = project.sections.map((s) => s.id)
    const oldIndex = ids.indexOf(String(active.id))
    const newIndex = ids.indexOf(String(over.id))
    reorderSections(project.id, arrayMove(ids, oldIndex, newIndex))
  }

  function handleWheel(e: WheelEvent) {
    e.preventDefault()
    setZoom((z) => Math.min(1.5, Math.max(0.4, z - e.deltaY * 0.001)))
  }

  function handlePointerDown(e: PointerEvent) {
    if (e.target !== e.currentTarget) return
    isPanning.current = true
    lastPointer.current = { x: e.clientX, y: e.clientY }
  }

  function handlePointerMove(e: PointerEvent) {
    if (!isPanning.current) return
    const dx = e.clientX - lastPointer.current.x
    const dy = e.clientY - lastPointer.current.y
    lastPointer.current = { x: e.clientX, y: e.clientY }
    setPan((p) => ({ x: p.x + dx, y: p.y + dy }))
  }

  function stopPanning() {
    isPanning.current = false
  }

  return (
    <div className="editor">
      <div className="editor-topbar">
        <div className="editor-topbar-left">
          <Link to="/dashboard" className="editor-back"><ArrowLeft size={16} /></Link>
          <input
            className="editor-name-input"
            value={project.name}
            onChange={(e) => renameProject(project.id, e.target.value)}
          />
          <span className="save-indicator">saved to this browser</span>
        </div>

        <div className="device-toggle">
          <button className={device === 'desktop' ? 'active' : ''} onClick={() => setDevice('desktop')}>
            <Monitor /> Desktop
          </button>
          <button className={device === 'tablet' ? 'active' : ''} onClick={() => setDevice('tablet')}>
            <Tablet /> Tablet
          </button>
          <button className={device === 'mobile' ? 'active' : ''} onClick={() => setDevice('mobile')}>
            <Smartphone /> Mobile
          </button>
        </div>

        <div className="editor-topbar-right">
          <Link to={`/preview/${project.id}`} className="btn btn-ghost">Preview</Link>
        </div>
      </div>

      <div className="editor-body">
        <aside className="toolbox-panel">
          <span className="panel-title">Toolbox</span>
          {TOOLS.map((t) => (
            <button
              key={t.type}
              className="tool-btn"
              onClick={() => setSelectedId(addSection(project.id, t.type))}
            >
              {t.icon} {t.label}
            </button>
          ))}
          <p className="toolbox-hint">Click a block to add it to the bottom of the page, then drag its handle to reorder.</p>
        </aside>

        <div
          className={`canvas-viewport ${isPanning.current ? 'panning' : ''}`}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopPanning}
          onPointerLeave={stopPanning}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedId(null)
          }}
        >
          <div
            className="canvas-world"
            style={{
              transform: `translate(calc(-50% + ${pan.x}px), ${pan.y}px) scale(${zoom})`,
            }}
          >
            <div className="artboard" style={{ width: DEVICE_WIDTHS[device] }}>
              {project.sections.length === 0 ? (
                <div className="empty-artboard">Add a block from the toolbox to start building.</div>
              ) : (
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={project.sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                    {project.sections.map((section) => (
                      <SortableSection
                        key={section.id}
                        section={section}
                        selected={section.id === selectedId}
                        onSelect={() => setSelectedId(section.id)}
                        onDuplicate={() => duplicateSection(project.id, section.id)}
                        onDelete={() => {
                          removeSection(project.id, section.id)
                          if (selectedId === section.id) setSelectedId(null)
                        }}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
              )}
            </div>
          </div>

          <div className="zoom-control">
            <button onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))}><ZoomOut /></button>
            <span className="zoom-value mono">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}><ZoomIn /></button>
          </div>
        </div>

        <aside className="inspector-panel">
          {!selectedSection ? (
            <div className="inspector-empty">Select a block on the canvas to edit its content and style here.</div>
          ) : (
            <>
              <span className="panel-title">{selectedSection.type} — inspector</span>

              <div className="field-group">
                <label className="field-label">Title</label>
                <textarea
                  className="field-textarea"
                  value={selectedSection.title}
                  onChange={(e) => updateSectionContent(project.id, selectedSection.id, { title: e.target.value })}
                />
              </div>

              {selectedSection.subtitle !== undefined && (
                <div className="field-group">
                  <label className="field-label">Subtitle</label>
                  <textarea
                    className="field-textarea"
                    value={selectedSection.subtitle}
                    onChange={(e) => updateSectionContent(project.id, selectedSection.id, { subtitle: e.target.value })}
                  />
                </div>
              )}

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Size (px)</label>
                  <input
                    type="number"
                    className="field-input"
                    value={selectedSection.style.fontSize}
                    onChange={(e) =>
                      updateSectionStyle(project.id, selectedSection.id, { fontSize: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Weight</label>
                  <div className="weight-group">
                    {[400, 600, 700].map((w) => (
                      <button
                        key={w}
                        className={selectedSection.style.fontWeight === w ? 'active' : ''}
                        onClick={() => updateSectionStyle(project.id, selectedSection.id, { fontWeight: w })}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Align</label>
                <div className="align-group">
                  {([
                    ['left', <AlignLeft key="l" />],
                    ['center', <AlignCenter key="c" />],
                    ['right', <AlignRight key="r" />],
                  ] as [Align, ReactNode][]).map(([value, icon]) => (
                    <button
                      key={value}
                      className={selectedSection.style.align === value ? 'active' : ''}
                      onClick={() => updateSectionStyle(project.id, selectedSection.id, { align: value })}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Text color</label>
                  <div className="color-input-row">
                    <input
                      type="color"
                      value={selectedSection.style.color}
                      onChange={(e) => updateSectionStyle(project.id, selectedSection.id, { color: e.target.value })}
                    />
                    <span className="mono">{selectedSection.style.color}</span>
                  </div>
                </div>
                <div className="field-group">
                  <label className="field-label">Background</label>
                  <div className="color-input-row">
                    <input
                      type="color"
                      value={selectedSection.style.background}
                      onChange={(e) => updateSectionStyle(project.id, selectedSection.id, { background: e.target.value })}
                    />
                    <span className="mono">{selectedSection.style.background}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
