
import React from 'react'
import services from '../content/data.services.json'
import { Section } from '../components/layout/Section.jsx'
import { Card } from '../components/ui/Card.jsx'

export default function Services() {
  return (
    <Section title="Servicios">
      <div className="grid cards">
        {services.map(s => (
          <Card key={s.id} title={s.name} subtitle={s.summary} meta={s.deliverables.join(' · ')} />
        ))}
      </div>
    </Section>
  )
}
