import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { register as reg } from '../slices/authSlice.js'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const { register, handleSubmit } = useForm()
  const dispatch = useDispatch()
  const nav = useNavigate()
  const { error } = useSelector(s => s.auth)

  const onSubmit = async (data) => {
    const r = await dispatch(reg(data))
    if (r.meta.requestStatus === 'fulfilled') nav('/login')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display:'grid', gap: 8, maxWidth: 320 }}>
      <h2>Register</h2>
      <input placeholder="Email" type="email" {...register('email', { required: true })} />
      <input placeholder="Password" type="password" {...register('password', { required: true, minLength: 6 })} />
      <button type="submit">Create Account</button>
      {error && <div style={{ color:'red' }}>{error}</div>}
    </form>
  )
}
