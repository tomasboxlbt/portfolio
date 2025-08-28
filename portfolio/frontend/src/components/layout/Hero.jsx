
import React from 'react'
import heroPng from '../../assets/images/hero.png'
import heroWebp from '../../assets/images/hero.webp'
import { useT } from '../../i18n/i18n.ts'

export function Hero(){
  const t = useT()
  return (
    <section className="hero container">
      <div className="hero__copy">
        <h1>Full‑stack Developers • React / Flask</h1>
        <p>{t('heroClaim')}</p>
        <div className="hero__ctas">
          <a className="btn primary" href="/projects">{t('viewProjects')}</a>
          <a className="btn" href="/contact">{t('requestQuote')}</a>
        </div>
      </div>
      <picture className="hero__media">
        <source srcSet={heroWebp} type="image/webp" />
        <img src={heroPng} alt="Mockups de proyectos" width="640" height="420" loading="lazy"/>
      </picture>
    </section>
  )
}
