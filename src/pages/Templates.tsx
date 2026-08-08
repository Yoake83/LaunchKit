import { useNavigate, Link } from 'react-router-dom'
import { Layout, Plus, ArrowRight } from 'lucide-react'
import { useProjectStore } from '../store/useProjectStore'
import { TEMPLATES } from '../templates'
import './Templates.css'

export default function Templates() {
  const navigate = useNavigate()
  const createProject = useProjectStore((s) => s.createProject)
  const createProjectFromTemplate = useProjectStore((s) => s.createProjectFromTemplate)

  function useTemplate(templateId: string) {
    const template = TEMPLATES.find((t) => t.id === templateId)
    if (!template) return
    const id = createProjectFromTemplate(template.name, template.sections)
    navigate(`/editor/${id}`)
  }

  function startBlank() {
    const id = createProject('Untitled project')
    navigate(`/editor/${id}`)
  }

  return (
    <div className="templates-page">
      <div className="templates-topbar">
        <div className="nav-logo">
          <span className="nav-logo-mark"><Layout size={13} color="#fff" /></span>
          LaunchKit
        </div>
        <Link to="/dashboard" className="btn btn-ghost">My projects</Link>
      </div>

      <div className="templates-inner">
        <div className="templates-head">
          <h1>Choose a template</h1>
          <p>Every template below is a real, editable project — pick one to fork it into the editor with its sections already in place, or start from a blank canvas.</p>
        </div>

        <div className="template-gallery">
          {TEMPLATES.map((t) => (
            <div className="gallery-card" key={t.id}>
              <div className="gallery-thumb" style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}>
                <div className="g-line w70" />
                <div className="g-line w45" />
                <div className="g-block" />
                <div className="g-row">
                  <div className="g-chip" />
                  <div className="g-chip" />
                </div>
              </div>
              <div className="gallery-body">
                <span className="mono">{t.kind}</span>
                <h3>{t.name}</h3>
                <p>{t.description}</p>
                <div className="gallery-actions">
                  <button className="btn btn-primary" onClick={() => useTemplate(t.id)}>
                    Use template <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button className="blank-card" onClick={startBlank}>
            <Plus />
            <span className="title">Start from a blank canvas</span>
            <span className="sub">Just a hero block, ready to build on</span>
          </button>
        </div>
      </div>
    </div>
  )
}
