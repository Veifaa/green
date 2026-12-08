import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { request } from '../../api'
import s from './style.module.css'

export default function RequestForm({checkout=false, items, onSuccess}) {
  const {register,handleSubmit,reset,formState:{errors,isSubmitting}} = useForm()
  const [message,setMessage] = useState('')
  async function send(fields) {
    setMessage('')
    try {
      await request(checkout?'/order/send':'/sale/send', checkout ? {...fields, items:JSON.stringify(items)} : fields)
      reset()
      if (checkout) onSuccess()
      else setMessage('Discount request received.')
    } catch { setMessage('Could not send. Check your connection and try again.') }
  }
  return <form className={s.form} onSubmit={handleSubmit(send)} noValidate>
    <label>Name<input autoComplete="name" {...register('name',{required:'Enter your name.',validate:v=>Boolean(v.trim())||'Enter your name.'})}/>{errors.name && <span role="alert">{errors.name.message}</span>}</label>
    <label>Phone<input type="tel" autoComplete="tel" {...register('phone',{required:'Enter your phone.',pattern:{value:/^[+0-9 ()-]{7,20}$/,message:'Enter a valid phone.'}})}/>{errors.phone && <span role="alert">{errors.phone.message}</span>}</label>
    <label>Email<input type="email" autoComplete="email" {...register('email',{required:'Enter your email.',pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:'Enter a valid email.'}})}/>{errors.email && <span role="alert">{errors.email.message}</span>}</label>
    <button className="action" disabled={isSubmitting}>{isSubmitting?'Sending…':checkout?'Place order':'Get a discount'}</button>
    {message && <p role="status">{message}</p>}
  </form>
}
