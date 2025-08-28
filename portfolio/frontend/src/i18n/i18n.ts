
import es from './es.json'
import en from './en.json'

type Dict = Record<string, any>
const dicts: Record<string, Dict> = { es, en }
const LS_KEY = 'locale'

let current = (localStorage.getItem(LS_KEY) || navigator.language.slice(0,2) || 'es')
if (!dicts[current]) current = 'es'
localStorage.setItem(LS_KEY, current)

export function t(key: string): string {
  const parts = key.split('.')
  let val: any = dicts[current]
  for (const p of parts) val = val?.[p]
  return (typeof val === 'string' ? val : key)
}

export function useT(){ return t }

export function setLocale(l: string){
  if (dicts[l]){
    current = l
    localStorage.setItem(LS_KEY, l)
    window.location.reload()
  }
}

export function getLocale(){ return current }
