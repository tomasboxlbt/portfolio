
let enabled = false

export function setAnalytics(id: string){
  enabled = !!id
  if (!enabled) return
  // Placeholder: inject your analytics snippet
  console.info('[analytics] enabled with id', id)
}

export function track(event: string, data?: Record<string, any>){
  if (!enabled) return
  console.info('[analytics]', event, data || {})
}
