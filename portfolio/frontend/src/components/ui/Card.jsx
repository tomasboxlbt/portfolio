
import React from 'react'
import { Link } from 'react-router-dom'

export function Card({ title, subtitle, meta, to = '#' }){
  return (
    <article className="card">
      <h3 className="card__title">{title}</h3>
      {subtitle && <p className="card__subtitle">{subtitle}</p>}
      {meta && <p className="card__meta">{meta}</p>}
      <Link className="card__link" to={to} aria-label={`Abrir ${title}`}>→</Link>
    </article>
  )
}
