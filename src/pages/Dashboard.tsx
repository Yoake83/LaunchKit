import { useNavigate, Link } from 'react-router-dom'
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from 'recharts'
import { Plus, Layout, ArrowRight, Trash2 } from 'lucide-react'
import { useProjectStore } from '../store/useProjectStore'
import './Dashboard.css'

export default function Dashboard() {
  const navigate = useNavigate()
  const projects = useProjectStore((s) => s.projects)
  const createProject = useProjectStore((s) => s.createProject)
  const deleteProject = useProjectStore((s) => s.deleteProject)

  const list = Object.values(projects).sort((a, b) => b.updatedAt - a.updatedAt)

  const chartData = list.map((p) => ({
    name: p.name.length > 10 ? p.name.slice(0, 10) + '…' : p.name,
    sections: p.sections.length,
  }))

  function handleCreate() {
    const id = createProject('Untitled project')
    navigate(`/editor/${id}`)
  }

  return (
    <div className="dash">
      <div className="dash-topbar">
        <div className="nav-logo">
          <span className="nav-logo-mark"><Layout size={13} color="#fff" /></span>
          LaunchKit
        </div>
        <Link to="/" className="btn btn-ghost">Back to site</Link>
      </div>

      <div className="dash-inner">
        <div className="dash-head">
          <div>
            <h1>Your projects</h1>
            <p>Everything here is saved to this browser — open one to keep editing.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/templates" className="btn btn-ghost">Browse templates</Link>
            <button className="btn btn-primary" onClick={handleCreate}><Plus size={15} /> New project</button>
          </div>
        </div>

        {list.length > 0 && (
          <div className="stat-panel">
            <div className="stat-panel-head">
              <h4>Sections per project</h4>
              <span className="mono">{list.length} project{list.length === 1 ? '' : 's'}</span>
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--ink-faint)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'var(--violet-dim)' }}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid var(--line)' }}
                />
                <Bar dataKey="sections" fill="var(--violet)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {list.length === 0 ? (
          <div className="project-grid">
            <button className="new-project-card" onClick={handleCreate}>
              <Plus /> Start your first project
            </button>
          </div>
        ) : (
          <div className="project-grid">
            {list.map((p) => (
              <div className="project-card" key={p.id}>
                <div className="project-thumb">
                  <div className="mini-block w70" />
                  <div className="mini-block w50" />
                </div>
                <div className="project-card-body">
                  <h4>{p.name}</h4>
                  <span className="mono">{p.sections.length} section{p.sections.length === 1 ? '' : 's'} · {new Date(p.updatedAt).toLocaleDateString()}</span>
                </div>
                <div className="project-card-actions">
                  <Link to={`/editor/${p.id}`}>Open <ArrowRight size={12} /></Link>
                  <button className="danger" onClick={() => deleteProject(p.id)}><Trash2 size={12} /></button>
                </div>
              </div>
            ))}
            <button className="new-project-card" onClick={handleCreate}>
              <Plus /> New project
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
