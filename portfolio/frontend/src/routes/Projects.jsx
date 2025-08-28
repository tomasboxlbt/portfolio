
import React, { useMemo, useState } from 'react'
import projectsData from '../content/data.projects.json'
import { Section } from '../components/layout/Section.jsx'
import { Card } from '../components/ui/Card.jsx'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const projects = useMemo(() => {
    if (filter === 'all') return projectsData
    return projectsData.filter(p => p.tags.includes(filter) || p.stack.includes(filter))
  }, [filter])

  const allTags = Array.from(new Set(projectsData.flatMap(p => [...p.tags, ...p.stack])))

  return (
    <Section title="Proyectos">
      <div className="filters" role="region" aria-label="Filtros">
        <label>
          <span>Filtro:</span>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">Todos</option>
            {allTags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <div className="grid cards">
        {projects.map(p => (
          <Card key={p.id} title={p.name} to="#" subtitle={p.stack.join(' • ')} meta={p.metrics.join(' · ')} />
        ))}
      </div>
    </Section>
  )
}
