
import React from 'react'
const Badge = ({label}) => <span className="badge">{label}</span>

export default (
  <div className="techs" role="list" aria-label="Tecnologías">
    <Badge label="React" />
    <Badge label="Vite" />
    <Badge label="Sass" />
    <Badge label="Flask" />
    <Badge label="Docker" />
    <Badge label="PostgreSQL" />
  </div>
)
