
import React, { useState } from 'react'
import { Section } from '../components/layout/Section.jsx'
import { TextField } from '../components/forms/TextField.jsx'
import { TextArea } from '../components/forms/TextArea.jsx'
import { FormMessage } from '../components/forms/FormMessage.jsx'
import { sendContact } from '../lib/api.ts'
import { useT } from '../i18n/i18n.ts'

export default function Contact() {
  const t = useT()
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({ name: '', email: '', message: '', hp: '' })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrors({})
    // simple client validation
    const errs = {}
    if (!form.name || form.name.length < 2) errs.name = t('nameTooShort')
    if (!/.+@.+\..+/.test(form.email)) errs.email = t('invalidEmail')
    if (!form.message || form.message.length < 10) errs.message = t('msgTooShort')
    if (form.hp) errs.hp = 'Bot detected'
    if (Object.keys(errs).length) { setErrors(errs); setStatus('error'); return }

    try {
      await sendContact(form)
      setStatus('success')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <Section title={t('contactUs')}>
      <form className="form" onSubmit={onSubmit} noValidate>
        <input type="text" name="company" value={form.hp} onChange={e=>setForm({...form,hp:e.target.value})} className="hp" tabIndex="-1" aria-hidden="true"/>
        <TextField id="name" label={t('name')} value={form.name} onChange={v=>setForm({...form,name:v})} error={errors.name} required />
        <TextField id="email" type="email" label={t('email')} value={form.email} onChange={v=>setForm({...form,email:v})} error={errors.email} required />
        <TextArea id="message" label={t('message')} value={form.message} onChange={v=>setForm({...form,message:v})} error={errors.message} rows={6} required />
        <button className="btn primary" type="submit" disabled={status==='loading'} aria-busy={status==='loading'}>{t('send')}</button>
        <FormMessage status={status} />
        <p className="legal">{t('privacyNote')}</p>
      </form>
    </Section>
  )
}
