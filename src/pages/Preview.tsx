import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Monitor, Tablet, Smartphone } from 'lucide-react'
import { useProjectStore } from '../store/useProjectStore'
import SectionRenderer from '../components/SectionRenderer'
import './Editor.css'
import './Preview.css'

const DEVICE_WIDTHS: Record<'desktop' | 'tablet' | 'mobile', number> = {
  desktop: 900,
  tablet: 560,
  mobile: 360,
}

export default function Preview() {
  const { projectId } = useParams()
  const project = useProjectStore((s) => (projectId ? s.projects[projectId] : undefined))
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')

  if (!project) {
    return (
      <div className="preview-page">
        <div className="preview-topbar">
          <Link to="/dashboard" className="editor-back"><ArrowLeft size={16} /></Link>
        </div>
        <div className="preview-stage">Project not found in this browser's storage.</div>
      </div>
    )
  }

  return (
    <div className="preview-page">
      <div className="preview-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to={`/editor/${project.id}`} className="editor-back"><ArrowLeft size={16} /></Link>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: 14 }}>{project.name}</strong>
        </div>
        <div className="device-toggle">
          <button className={device === 'desktop' ? 'active' : ''} onClick={() => setDevice('desktop')}><Monitor /> Desktop</button>
          <button className={device === 'tablet' ? 'active' : ''} onClick={() => setDevice('tablet')}><Tablet /> Tablet</button>
          <button className={device === 'mobile' ? 'active' : ''} onClick={() => setDevice('mobile')}><Smartphone /> Mobile</button>
        </div>
        <span />
      </div>
      <div className="preview-stage">
        <div className="preview-frame" style={{ width: DEVICE_WIDTHS[device] }}>
          {project.sections.map((section) => (
            <SectionRenderer key={section.id} section={section} />
          ))}
        </div>
      </div>
    </div>
  )
}
