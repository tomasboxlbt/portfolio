
import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../../lib/hooks/useTheme.js'
import { useT, setLocale, getLocale } from '../../i18n/i18n.ts'
import { Logo } from '../media/Logo.jsx'

export function Navbar(){
  const { theme, toggle } = useTheme()
  const t = useT()
  const current = getLocale()

  return (
    <header className="header" role="banner">
      <nav className="nav container" aria-label="Principal">
        <Link to="/" className="brand"><Logo /><span className="sr-only">Home</span></Link>
        <ul className="menu" role="menubar">
          <li role="none"><NavLink to="/">{t('nav.home')}</NavLink></li>
          <li role="none"><NavLink to="/projects">{t('nav.projects')}</NavLink></li>
          <li role="none"><NavLink to="/services">{t('nav.services')}</NavLink></li>
          <li role="none"><NavLink to="/about">{t('nav.about')}</NavLink></li>
          <li role="none"><NavLink to="/contact">{t('nav.contact')}</NavLink></li>
        </ul>
        <div className="actions">
          <button className="btn ghost" onClick={toggle} aria-label="Toggle theme">{theme==='dark'?'🌙':'☀️'}</button>
          <label className="sr-only" htmlFor="lang">Idioma</label>
          <select id="lang" value={current} onChange={e=>setLocale(e.target.value)} aria-label="Switch language">
            <option value="es">ES</option>
            <option value="en">EN</option>
          </select>
        </div>
      </nav>
    </header>
  )
}
