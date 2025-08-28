
import { useEffect, useState } from 'react'
export function useScrollSpy(ids = []){
  const [active, setActive] = useState(null)
  useEffect(() => {
    const handler = () => {
      let current = null
      ids.forEach(id => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight*0.4) current = id
      })
      setActive(current)
    }
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [ids])
  return active
}
