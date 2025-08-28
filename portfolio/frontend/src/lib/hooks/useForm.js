
import { useState } from 'react'
export function useForm(initial = {}){
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const set = (k, v) => setValues({ ...values, [k]: v })
  return { values, set, errors, setErrors }
}
