
import React from 'react'
import { Hero } from '../components/layout/Hero.jsx'
import { Section } from '../components/layout/Section.jsx'
import projects from '../content/data.projects.json'
import techs from '../components/media/TechIcons.jsx'
import testimonials from '../content/data.testimonials.json'
import { Card } from '../components/ui/Card.jsx'
import { useT } from '../i18n/i18n.ts'

export default function Home() {
  const t = useT()
  return (
    <>
      <Hero />
      <Section title={t('whatWeDo')}>
        <ul className="bullets" role="list">
          <li>React / Vite / SPA & SSR-ready</li>
          <li>APIs Flask / Node, integración CI/CD</li>
          <li>SEO, performance y accesibilidad AA+</li>
          <li>Diseño UI y componentes escalables</li>
        </ul>
      </Section>
      <Section title={t('featuredProjects')}>
        <div className="grid cards">
          {projects.slice(0,3).map(p => <Card key={p.id} title={p.name} to="/projects" subtitle={p.stack.join(' • ')} meta={p.metrics.join(' · ')} />)}
        </div>
      </Section>
      <Section title="Stack">
        {techs}
      </Section>
      <Section title={t('testimonials')}>
        <div className="testimonials">
          {testimonials.map(x => (
            <blockquote key={x.id} className="quote">
              <p>“{x.quote}”</p>
              <footer>— {x.author}, <cite>{x.role}</cite></footer>
            </blockquote>
          ))}
        </div>
      </Section>
    </>
  )
}
