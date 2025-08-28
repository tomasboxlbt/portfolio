
import React from 'react'
import { useT } from '../../i18n/i18n.ts'

export function Footer(){
  const t = useT()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p>© {new Date().getFullYear()} {{NOMBRE_1}} & {{NOMBRE_2}}</p>
          <p>{t('rights')}</p>
        </div>
        <ul className="links" role="list">
          <li><a href="#" aria-label="GitHub">GitHub</a></li>
          <li><a href="#" aria-label="LinkedIn">LinkedIn</a></li>
          <li><a href="#" aria-label="X">X</a></li>
        </ul>
        <div className="cta">
          <a className="btn primary" href="/contact">{t('cta')}</a>
        </div>
      </div>
    </footer>
  )
}
