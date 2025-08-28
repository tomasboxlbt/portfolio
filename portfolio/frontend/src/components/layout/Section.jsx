
import React from 'react'
export function Section({ title, children }){
  return (
    <section className="section">
      {title && <h2 className="section__title">{title}</h2>}
      <div className="section__content">{children}</div>
    </section>
  )
}
