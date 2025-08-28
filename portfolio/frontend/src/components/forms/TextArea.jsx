
import React from 'react'

export function TextArea({ id, label, value, onChange, error, rows=4, required }){
  return (
    <div className={`field ${error?'has-error':''}`}>
      <label htmlFor={id}>{label}{required && ' *'}</label>
      <textarea id={id} name={id} rows={rows} value={value} onChange={e=>onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error?`${id}-err`:undefined}></textarea>
      {error && <span id={`${id}-err`} role="alert" className="error">{error}</span>}
    </div>
  )
}
