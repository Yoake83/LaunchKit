import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Copy, Trash2 } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Section } from '../types'
import SectionRenderer from './SectionRenderer'

export default function SortableSection({
  section,
  selected,
  onSelect,
  onDuplicate,
  onDelete,
}: {
  section: Section
  selected: boolean
  onSelect: () => void
  onDuplicate: () => void
  onDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
  })

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`editor-section ${selected ? 'selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      <span className="section-label mono">{section.type}</span>
      <button className="section-drag-handle" {...attributes} {...listeners} aria-label="Reorder section">
        <GripVertical />
      </button>
      {selected && (
        <div className="section-toolbar">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDuplicate()
            }}
            aria-label="Duplicate section"
          >
            <Copy />
          </button>
          <button
            className="danger"
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            aria-label="Delete section"
          >
            <Trash2 />
          </button>
        </div>
      )}
      <SectionRenderer section={section} />
    </div>
  )
}
