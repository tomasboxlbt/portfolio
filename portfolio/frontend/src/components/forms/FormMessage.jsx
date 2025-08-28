
import React from 'react'
import { useT } from '../../i18n/i18n.ts'

export function FormMessage({ status }){
  const t = useT()
  if (status === 'success') return <p className="form-msg success" role="status">{t('msgSent')}</p>
  if (status === 'error') return <p className="form-msg error" role="status">{t('msgError')}</p>
  if (status === 'loading') return <p className="form-msg loading" role="status">{t('sending')}</p>
  return null
}
