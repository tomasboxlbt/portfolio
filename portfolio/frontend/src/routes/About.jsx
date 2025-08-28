
import React from 'react'
import timeline from '../content/data.timeline.json'
import { Section } from '../components/layout/Section.jsx'
import { Avatar } from '../components/media/Avatar.jsx'

export default function About() {
  return (
    <>
      <Section title="Sobre nosotros">
        <div className="about">
          <div className="people">
            <div className="person"><Avatar alt="{{NOMBRE_1}}" /><h3>{{NOMBRE_1}}</h3><p>Frontend / React</p></div>
            <div className="person"><Avatar alt="{{NOMBRE_2}}" /><h3>{{NOMBRE_2}}</h3><p>Full‑stack / Flask</p></div>
          </div>
        </div>
      </Section>
      <Section title="Experiencia">
        <ol className="timeline">
          {timeline.map(x => <li key={x.id}><strong>{x.year}</strong> — {x.role} @ {x.client}</li>)}
        </ol>
      </Section>
    </>
  )
}
