
import React from 'react'

export function TextField({ id, label, type='text', value, onChange, error, required }){
  return (
    <div className={`field ${error?'has-error':''}`}>
      <label htmlFor={id}>{label}{required && ' *'}</label>
      <input id={id} name={id} type={type} value={value} onChange={e=>onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error?`${id}-err`:undefined}/>
      {error && <span id={`${id}-err`} role="alert" className="error">{error}</span>}
    </div>
  )
}
